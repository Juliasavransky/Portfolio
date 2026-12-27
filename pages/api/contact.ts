import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';
import { parseContact } from '@/lib/contact';
import { EMAIL } from '@/lib/site';

export default async function handler(req: NextApiRequest, res: NextApiResponse<{ message: string }>) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });
  // Hidden field that only bots fill in.
  if (req.body?.website) return res.status(200).json({ message: 'Sent' });

  const contact = parseContact(req.body);
  if (!contact) return res.status(400).json({ message: 'Invalid fields' });

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: process.env.EMAIL_USERNAME, pass: process.env.EMAIL_PASSWORD },
    });
    await transporter.sendMail({
      from: process.env.EMAIL_USERNAME,
      to: EMAIL,
      replyTo: contact.email,
      subject: `פנייה מהאתר: ${contact.name.replace(/[\r\n]+/g, ' ')}`,
      text: `${contact.name}\n${contact.email}\n\n${contact.message}`,
    });
    return res.status(200).json({ message: 'Sent' });
  } catch (error) {
    console.error('Contact mail failed:', error);
    return res.status(500).json({ message: 'Failed to send' });
  }
}
