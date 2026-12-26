import { NextRequest, NextResponse } from 'next/server';

interface AppointmentPayload {
  fullName: string;
  phone: string;
  email: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  website?: string; // Honeypot field — must stay empty
  formOpenedAt?: number;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s().-]{7,24}$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<AppointmentPayload>;

    // Anti-spam honeypot check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: 'Submission rejected by spam protection.' },
        { status: 400 }
      );
    }

    // Anti-bot minimum dwell check (if client timestamp supplied)
    if (typeof body.formOpenedAt === 'number' && Date.now() - body.formOpenedAt < 1200) {
      return NextResponse.json(
        { ok: false, error: 'Please take a moment to review your appointment details before submitting.' },
        { status: 400 }
      );
    }

    const fullName = (body.fullName ?? '').trim();
    const phone = (body.phone ?? '').trim();
    const email = (body.email ?? '').trim();
    const treatment = (body.treatment ?? '').trim();
    const preferredDate = (body.preferredDate ?? '').trim();
    const preferredTime = (body.preferredTime ?? '').trim();
    const message = (body.message ?? '').trim();

    if (fullName.length < 2) {
      return NextResponse.json({ ok: false, error: 'Please enter your full name.' }, { status: 400 });
    }
    if (!PHONE_REGEX.test(phone)) {
      return NextResponse.json({ ok: false, error: 'Please provide a valid phone number.' }, { status: 400 });
    }
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ ok: false, error: 'Please provide a valid email address.' }, { status: 400 });
    }
    if (!treatment) {
      return NextResponse.json({ ok: false, error: 'Please select a dental treatment.' }, { status: 400 });
    }
    if (!preferredDate || !preferredTime) {
      return NextResponse.json(
        { ok: false, error: 'Please select both a preferred date and time.' },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.BOOKING_TO_EMAIL;
    const fromEmail = process.env.BOOKING_FROM_EMAIL || 'Haya Dental Clinic <bookings@hayadental.com>';
    const webhookUrl = process.env.BOOKING_WEBHOOK_URL;

    // Option 1: Dispatch via Clinic Booking Webhook
    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.BOOKING_WEBHOOK_SECRET
            ? { 'x-booking-secret': process.env.BOOKING_WEBHOOK_SECRET }
            : {}),
        },
        body: JSON.stringify({
          clinic: 'HAYA DENTAL CLINIC',
          submittedAt: new Date().toISOString(),
          fullName,
          phone,
          email,
          treatment,
          preferredDate,
          preferredTime,
          message,
        }),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: 'The clinic scheduling endpoint returned an error. Please contact our concierge directly.',
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        channel: 'webhook',
        message: 'Your appointment request has been transmitted to our clinic concierge.',
      });
    }

    // Option 2: Dispatch via Resend Email API
    if (resendKey && toEmail) {
      const emailHtml = `
        <div style="font-family: Georgia, serif; color: #202020; background: #F8F6F1; padding: 32px;">
          <h2 style="margin: 0 0 8px; font-weight: 500; letter-spacing: 0.08em;">HAYA DENTAL CLINIC</h2>
          <p style="margin: 0 0 24px; color: #9E7E43; font-size: 13px;">New Appointment Request</p>
          <table style="width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; font-size: 14px;">
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #E9E1D5;"><strong>Patient</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #E9E1D5;">${escapeHtml(fullName)}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #E9E1D5;"><strong>Phone</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #E9E1D5;">${escapeHtml(phone)}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #E9E1D5;"><strong>Email</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #E9E1D5;">${escapeHtml(email)}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #E9E1D5;"><strong>Treatment</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #E9E1D5;">${escapeHtml(treatment)}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #E9E1D5;"><strong>Preferred Date</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #E9E1D5;">${escapeHtml(preferredDate)}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #E9E1D5;"><strong>Preferred Time</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #E9E1D5;">${escapeHtml(preferredTime)}</td></tr>
            <tr><td style="padding: 8px 0;"><strong>Notes</strong></td><td style="padding: 8px 0;">${escapeHtml(message || 'None provided')}</td></tr>
          </table>
        </div>
      `;

      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `Appointment Request: ${fullName} — ${treatment}`,
          html: emailHtml,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Email delivery could not be completed at this moment. Please reach out directly by phone or WhatsApp.',
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        channel: 'email',
        message: 'Your appointment request has been sent to our clinic team.',
      });
    }

    // Honest unconfigured backend response — never fake a booking confirmation
    return NextResponse.json(
      {
        ok: false,
        code: 'BOOKING_BACKEND_UNCONFIGURED',
        error:
          'Online booking dispatch is validated and ready, but the clinic email or scheduling webhook has not yet been connected in environment variables (RESEND_API_KEY / BOOKING_WEBHOOK_URL). Please contact the clinic directly to finalize your appointment.',
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to process the appointment request. Please verify your inputs and try again.' },
      { status: 400 }
    );
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
