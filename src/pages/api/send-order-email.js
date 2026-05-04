import { Resend } from "resend";
import { createClient } from "@supabase/supabase-js";
import { orderConfirmationEmail } from "../../../lib/emailTemplates";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
);

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { orderId } = req.body;

  if (!orderId) {
    return res.status(400).json({ error: "Order ID required" });
  }

  try {
    // Fetch order with items
    const { data: order, error: orderError } = await supabaseAdmin
      .from("orders")
      .select(
        `
        *,
        order_items (
          id,
          quantity,
          price_at_purchase,
          product_id,
          products: product_id (title, artist)
        )
      `,
      )
      .eq("id", orderId)
      .single();

    if (orderError || !order) {
      return res.status(404).json({ error: "Order not found" });
    }

    // Format items for email
    const items = order.order_items.map((item) => ({
      title: item.products.title,
      artist: item.products.artist,
      quantity: item.quantity,
      price_at_purchase: item.price_at_purchase,
    }));

    // Send confirmation email to customer
    const emailHtml = orderConfirmationEmail({ order, items });

    const sendResult = await resend.emails.send({
      from: "noreply@shop.3krecordshop.com",
      to: order.email,
      subject: `Order Confirmation - 3k Records`,
      html: emailHtml,
    });

    if (sendResult.error) {
      console.error("Resend error:", sendResult.error);
      // Log error to database
      await supabaseAdmin
        .from("orders")
        .update({
          email_sent: false,
          email_error: sendResult.error.message,
        })
        .eq("id", orderId);
      return res.status(500).json({ error: "Failed to send email" });
    }

    // Log successful send to database
    await supabaseAdmin
      .from("orders")
      .update({
        email_sent: true,
        email_sent_at: new Date().toISOString(),
      })
      .eq("id", orderId);

    // Send admin notification email
    const itemListHtml = items
      .map(
        (item) =>
          `<tr>
            <td style="padding:6px 12px;border-bottom:1px solid #e0e0e0;">${item.title}</td>
            <td style="padding:6px 12px;border-bottom:1px solid #e0e0e0;">${item.artist}</td>
            <td style="padding:6px 12px;border-bottom:1px solid #e0e0e0;text-align:center;">${item.quantity}</td>
            <td style="padding:6px 12px;border-bottom:1px solid #e0e0e0;text-align:right;">$${(item.price_at_purchase * item.quantity).toFixed(2)}</td>
          </tr>`,
      )
      .join("");

    const adminEmailHtml = `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1a1a2e;">
        <h2 style="background:#1a1a2e;color:#FCFAFA;padding:16px 24px;margin:0;border-radius:8px 8px 0 0;">
          New Order Received
        </h2>
        <div style="background:#FCFAFA;padding:24px;border:1px solid #e0e0e0;border-top:none;border-radius:0 0 8px 8px;">
          <p><strong>Order ID:</strong> ${order.id}</p>
          <p><strong>Customer:</strong> ${order.email}</p>
          <p><strong>Date:</strong> ${new Date(order.created_at).toLocaleString()}</p>
          <p><strong>Shipping Address:</strong><br/>${order.shipping_address?.replace(/\n/g, "<br/>")}</p>
          <h3 style="margin-top:24px;">Items</h3>
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <thead>
              <tr style="background:#f5f3f0;">
                <th style="padding:8px 12px;text-align:left;">Title</th>
                <th style="padding:8px 12px;text-align:left;">Artist</th>
                <th style="padding:8px 12px;text-align:center;">Qty</th>
                <th style="padding:8px 12px;text-align:right;">Subtotal</th>
              </tr>
            </thead>
            <tbody>${itemListHtml}</tbody>
          </table>
          <p style="text-align:right;font-size:16px;font-weight:700;margin-top:16px;">
            Total: $${Number(order.total_amount).toFixed(2)}
          </p>
          <a href="${process.env.NEXT_PUBLIC_BASE_URL}/admin"
             style="display:inline-block;margin-top:16px;background:#1a1a2e;color:#FCFAFA;padding:10px 24px;border-radius:4px;text-decoration:none;font-weight:600;">
            View in Admin
          </a>
        </div>
      </div>
    `;

    await resend.emails.send({
      from: "noreply@shop.3krecordshop.com",
      to: "3k.co.us@gmail.com",
      subject: `New Order #${order.id} - $${Number(order.total_amount).toFixed(2)}`,
      html: adminEmailHtml,
    });

    return res.status(200).json({
      message: "Email sent successfully",
      emailId: sendResult.data.id,
    });
  } catch (err) {
    console.error("API error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
