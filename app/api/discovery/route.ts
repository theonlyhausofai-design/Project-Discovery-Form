import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, phone, service, budget, timeline, brandAssets, websiteUrl, socialLinks, message } = body;

  const { error } = await resend.emails.send({
    from: "The Website Department <onboarding@resend.dev>",
    to: "thewebsitedept@gmail.com",
    replyTo: email,
    subject: `New Discovery Submission — ${name} (${service})`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #0A0A0A; color: #f1f5f9; padding: 40px; border-radius: 4px;">
        <h1 style="font-size: 28px; font-weight: 400; color: #C9A84C; margin-bottom: 8px;">New Discovery Submission</h1>
        <p style="color: #666; font-size: 13px; letter-spacing: 0.1em; margin-bottom: 36px; font-family: sans-serif;">THE WEBSITE DEPARTMENT</p>

        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #999; font-size: 11px; letter-spacing: 0.12em; font-family: sans-serif; width: 40%;">NAME</td>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #f1f5f9; font-size: 15px;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #999; font-size: 11px; letter-spacing: 0.12em; font-family: sans-serif;">EMAIL</td>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #C9A84C; font-size: 15px;">${email}</td>
          </tr>
          <tr>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #999; font-size: 11px; letter-spacing: 0.12em; font-family: sans-serif;">PHONE</td>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #f1f5f9; font-size: 15px;">${phone}</td>
          </tr>
          <tr>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #999; font-size: 11px; letter-spacing: 0.12em; font-family: sans-serif;">SERVICE</td>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #f1f5f9; font-size: 15px;">${service}</td>
          </tr>
          <tr>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #999; font-size: 11px; letter-spacing: 0.12em; font-family: sans-serif;">BUDGET</td>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #f1f5f9; font-size: 15px;">${budget}</td>
          </tr>
          <tr>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #999; font-size: 11px; letter-spacing: 0.12em; font-family: sans-serif;">TIMELINE</td>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #f1f5f9; font-size: 15px;">${timeline}</td>
          </tr>
          <tr>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #999; font-size: 11px; letter-spacing: 0.12em; font-family: sans-serif;">BRAND ASSETS</td>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #f1f5f9; font-size: 15px;">${brandAssets?.length ? brandAssets.join(", ") : "None specified"}</td>
          </tr>
          <tr>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #999; font-size: 11px; letter-spacing: 0.12em; font-family: sans-serif;">WEBSITE</td>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #C9A84C; font-size: 15px;">${websiteUrl || "—"}</td>
          </tr>
          <tr>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #999; font-size: 11px; letter-spacing: 0.12em; font-family: sans-serif;">SOCIAL LINKS</td>
            <td style="padding: 14px 0; border-bottom: 1px solid #1f1f1f; color: #f1f5f9; font-size: 14px; white-space: pre-line;">${socialLinks || "—"}</td>
          </tr>
        </table>

        ${message ? `
        <div style="margin-top: 28px; padding: 20px; background: #111; border-left: 2px solid #C9A84C;">
          <p style="color: #999; font-size: 11px; letter-spacing: 0.12em; font-family: sans-serif; margin-bottom: 10px;">ADDITIONAL NOTES</p>
          <p style="color: #f1f5f9; font-size: 15px; line-height: 1.6; margin: 0;">${message}</p>
        </div>` : ""}

        <div style="margin-top: 36px; padding-top: 24px; border-top: 1px solid #1f1f1f;">
          <a href="https://api.leadconnectorhq.com/widget/bookings/jobs-booked-system"
             style="display: inline-block; padding: 14px 28px; background: #C9A84C; color: #000; font-size: 11px; letter-spacing: 0.15em; font-family: sans-serif; font-weight: 600; text-decoration: none;">
            BOOK THEIR CALL
          </a>
        </div>
      </div>
    `,
  });

  if (error) {
    return NextResponse.json({ error }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
