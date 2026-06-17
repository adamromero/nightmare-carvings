import { Resend } from "resend";

export type OrderEmailItem = {
   title: string;
   pdfUrl: string;
   price: number;
};

function formatPrice(cents: number): string {
   return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
   }).format(cents / 100);
}

export async function sendOrderConfirmationEmail(
   email: string,
   items: OrderEmailItem[],
   total: number,
   successUrl: string,
) {
   if (!process.env.RESEND_API_KEY) {
      console.warn(
         "RESEND_API_KEY not set — skipping order confirmation email.",
      );
      return;
   }

   const resend = new Resend(process.env.RESEND_API_KEY);

   const itemsHtml = items
      .map(
         (item) => `
      <tr>
        <td style="padding: 8px 0; color: #d1d5db;">${item.title}</td>
        <td style="padding: 8px 0; color: #d1d5db; text-align: right;">${formatPrice(item.price)}</td>
        <td style="padding: 8px 0; text-align: right;">
          <a href="${item.pdfUrl}" style="color: #22c55e; text-decoration: none;">Download PDF</a>
        </td>
      </tr>
    `,
      )
      .join("");

   await resend.emails.send({
      from: process.env.EMAIL_FROM || "orders@nightmarecarvings.com",
      to: email,
      subject: "Your Nightmare Carvings patterns are ready!",
      html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #ffffff; padding: 32px; border-radius: 8px;">
        <h1 style="color: #f97316; margin-bottom: 8px;">Thank you for your order!</h1>
        <p style="color: #d1d5db; margin-bottom: 24px;">Your pumpkin carving patterns are ready to download.</p>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <thead>
            <tr>
              <th style="text-align: left; color: #9ca3af; padding-bottom: 8px; border-bottom: 1px solid #374151;">Pattern</th>
              <th style="text-align: right; color: #9ca3af; padding-bottom: 8px; border-bottom: 1px solid #374151;">Price</th>
              <th style="text-align: right; color: #9ca3af; padding-bottom: 8px; border-bottom: 1px solid #374151;">Download</th>
            </tr>
          </thead>
          <tbody>${itemsHtml}</tbody>
        </table>
        <p style="color: #d1d5db; margin-bottom: 8px;"><strong>Total: ${formatPrice(total)}</strong></p>
        <p style="color: #9ca3af; font-size: 14px;">
          You can also access your downloads at
          <a href="${successUrl}" style="color: #22c55e;">your order confirmation page</a>.
        </p>
      </div>
    `,
   });
}
