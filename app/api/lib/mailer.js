import nodemailer from 'nodemailer';

export function createTransport() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.NODEMAILER_EMAIL,
      pass: process.env.NODEMAILER_PW,
    },
  });
}

// Reads a multipart lead form (name, email, phoneNumber, description, optional file).
export async function readLeadForm(request) {
  const formData = await request.formData();
  const get = (k) => String(formData.get(k) ?? '').trim();
  const file = formData.get('file');

  const attachments = [];
  if (file && typeof file === 'object' && 'arrayBuffer' in file && file.size > 0) {
    attachments.push({
      filename: file.name,
      content: Buffer.from(await file.arrayBuffer()),
      contentType: file.type,
    });
  }

  return {
    name: get('name'),
    email: get('email'),
    phoneNumber: get('phoneNumber'),
    description: get('description'),
    attachments,
  };
}

export async function sendLead({ subject, text, replyTo, attachments = [] }) {
  const transporter = createTransport();
  return transporter.sendMail({
    from: process.env.NODEMAILER_EMAIL,
    to: process.env.ARIZONA_SIGN_EMAIL,
    replyTo: replyTo || undefined,
    subject,
    text,
    attachments,
  });
}
