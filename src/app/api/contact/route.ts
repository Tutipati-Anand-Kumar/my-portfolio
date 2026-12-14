import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request) {
  try {
    const { name, email, phone, subject, message } = await request.json();
    const cleanPhone = typeof phone === 'string' && phone.trim() ? phone.trim() : 'Not provided';

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'anandk85260@gmail.com',
      replyTo: typeof email === 'string' ? email : undefined,
      subject: `New Contact Form Submission: ${subject}`,
      text: `
        Name: ${name}
        Email: ${email}
        Mobile: ${cleanPhone}
        Subject: ${subject}
        Message: ${message}
      `,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${escapeHtml(String(name ?? ''))}</p>
        <p><strong>Email:</strong> ${escapeHtml(String(email ?? ''))}</p>
        <p><strong>Mobile:</strong> ${escapeHtml(cleanPhone)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(String(subject ?? ''))}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(String(message ?? '')).replace(/\n/g, '<br />')}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ message: 'Error sending email' }, { status: 500 });
  }
}
