import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, message } = body;
    
    // Validate inputs
    if (!name || !email || !message) {
      return NextResponse.json(
        { message: 'Name, email, and message are required fields' },
        { status: 400 }
      );
    }
    
    // Create a transporter using SMTP
    const transporter = nodemailer.createTransport({
      service: 'gmail', // Or use specific SMTP config: host, port, secure, etc.
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
    
    // Compose the email
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@eaglemarketing.com',
      to: process.env.EMAIL_TO || 'hello@eaglemarketing.com',
      replyTo: email,
      subject: `New Contact Form Submission from ${name}`,
      text: `
        Name: ${name}
        Email: ${email}
        Company: ${company || 'Not provided'}
        
        Message:
        ${message}
      `,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company || 'Not provided'}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    };
    
    // Send the email
    await transporter.sendMail(mailOptions);
    
    // Log the submission (optional)
    console.log('Contact form submission:', { name, email, company, message });
    
    return NextResponse.json(
      { message: 'Thanks for reaching out! We\'ll get back to you soon.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { message: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
