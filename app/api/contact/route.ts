// import { NextRequest, NextResponse } from 'next/server';
// import { Resend } from 'resend';

// const resend = new Resend(process.env.RESEND_API_KEY);

// // The three recipients who should receive every contact form submission
// const RECIPIENTS = [
//   // 'parvez@bdsourcing.net',
//   // 'zai@bdsourcing.net',
//   // 'belayet@bdsourcing.net',
//   'abidkh515@gmail.com'
// ];
import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const DEFAULT_TEST_RECIPIENT = 'khabid2727@gmail.com';

const RECIPIENTS = process.env.CONTACT_RECIPIENTS
  ? process.env.CONTACT_RECIPIENTS.split(',').map((e) => e.trim()).filter(Boolean)
  : [DEFAULT_TEST_RECIPIENT];

const FROM_ADDRESS = process.env.CONTACT_FROM_ADDRESS || 'BD Sourcing Website <onboarding@resend.dev>';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      company,
      email,
      phone,
      country,
      inquiryType,
      message,
      productInterest, // array of strings
    } = body;

    // Basic server-side validation (mirrors the client-side checks)
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const productList =
      Array.isArray(productInterest) && productInterest.length
        ? productInterest.join(', ')
        : 'Not specified';

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background:#0d1b2e;padding:24px 28px;border-radius:8px 8px 0 0;">
          <h2 style="color:#c9a84c;margin:0;font-size:18px;">New Contact Form Submission</h2>
          <p style="color:rgba(255,255,255,0.6);margin:6px 0 0;font-size:13px;">BD Sourcing Website</p>
        </div>
        <div style="border:1px solid #e5e2da;border-top:none;padding:28px;border-radius:0 0 8px 8px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;color:#1a1a2e;">
            <tr><td style="padding:8px 0;color:#6b7280;width:140px;">Name</td><td style="padding:8px 0;font-weight:600;">${escapeHtml(name)}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;">Company</td><td style="padding:8px 0;">${escapeHtml(company || 'Not provided')}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;">Email</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(email)}" style="color:#0d1b2e;">${escapeHtml(email)}</a></td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;">Phone</td><td style="padding:8px 0;">${escapeHtml(phone || 'Not provided')}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;">Country</td><td style="padding:8px 0;">${escapeHtml(country || 'Not specified')}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;">Inquiry Type</td><td style="padding:8px 0;">${escapeHtml(inquiryType || 'Not specified')}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;vertical-align:top;">Product Interest</td><td style="padding:8px 0;">${escapeHtml(productList)}</td></tr>
          </table>
          <div style="margin-top:18px;padding-top:18px;border-top:1px solid #e5e2da;">
            <p style="color:#6b7280;font-size:13px;margin:0 0 6px;">Message</p>
            <p style="font-size:14px;line-height:1.6;white-space:pre-wrap;margin:0;">${escapeHtml(message)}</p>
          </div>
        </div>
      </div>
    `;
const { error } = await resend.emails.send({
  from: FROM_ADDRESS,
  to: RECIPIENTS,
      replyTo: email,
      subject: `New Inquiry from ${name}${company ? ` (${company})` : ''}`,
      html,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json(
        { error: 'Failed to send email. Please try again or contact us directly.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}

function escapeHtml(str: string) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
