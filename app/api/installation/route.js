import { NextResponse } from 'next/server';
import { readLeadForm, sendLead } from '../lib/mailer';

export async function POST(request) {
  try {
    const { name, email, phoneNumber, description, attachments } = await readLeadForm(request);
    if (!name || !email || !description) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }
    await sendLead({
      subject: `Installation Quote Request: ${name}`,
      replyTo: email,
      text: `Name: ${name}\nEmail: ${email}\nPhone Number: ${phoneNumber}\nInstallation Description: ${description}`,
      attachments,
    });
    return NextResponse.json({ message: 'email sent' }, { status: 200 });
  } catch (error) {
    console.error('Error sending installation email:', error);
    return NextResponse.json({ message: 'Unable to send email' }, { status: 500 });
  }
}
