import nodemailer from 'nodemailer';
import clientPromise from '@/lib/mongodb';

/**
 * Interface for email sending options
 */
interface EmailOptions {
  to: string | string[];
  subject: string;
  htmlContent: string;
  from?: string; // Optional, will default to EMAIL_SERVER_USER
  cc?: string | string[];
  bcc?: string | string[];
  attachments?: nodemailer.SendMailOptions['attachments'];
}

/**
 * Gets email settings from database or falls back to environment variables
 */
async function getEmailSettings() {
  // In development mode, use environment variables directly
  if (process.env.NODE_ENV === 'development') {
    console.log('Using development email settings from environment variables');
    return {
      host: process.env.EMAIL_SERVER_HOST,
      port: Number(process.env.EMAIL_SERVER_PORT),
      secure: process.env.EMAIL_SERVER_SECURE === 'true',
      user: process.env.EMAIL_SERVER_USER,
      password: process.env.EMAIL_SERVER_PASSWORD,
      from: process.env.EMAIL_FROM,
    };
  }

  try {
    // Connect to MongoDB
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB || 'eagle_marketing');
    
    // Get active email settings from the database
    const settings = await db.collection('emailsettings').findOne({ isActive: true });
    
    if (settings) {
      return {
        host: settings.host,
        port: settings.port,
        secure: settings.secure,
        user: settings.user,
        password: settings.password,
        from: settings.from,
      };
    }
  } catch (error) {
    console.error('Error fetching email settings from database:', error);
  }
  
  // Fall back to environment variables if no settings in database
  return {
    host: process.env.EMAIL_SERVER_HOST,
    port: Number(process.env.EMAIL_SERVER_PORT),
    secure: process.env.EMAIL_SERVER_SECURE === 'true',
    user: process.env.EMAIL_SERVER_USER,
    password: process.env.EMAIL_SERVER_PASSWORD,
    from: process.env.EMAIL_FROM,
  };
}

/**
 * Reusable function to send emails with nodemailer
 */
export async function sendEmail(options: EmailOptions) {
  const {
    to,
    subject,
    htmlContent,
    cc,
    bcc,
    attachments
  } = options;

  // Get email settings (from database or environment variables)
  const settings = await getEmailSettings();
  const from = options.from || settings.from;

  // Create a transporter using SMTP
  const transporter = nodemailer.createTransport({
    host: settings.host,
    port: settings.port,
    secure: settings.secure,
    auth: {
      user: settings.user,
      pass: settings.password,
    },
  });

  // Configure the email options
  const mailOptions = {
    from,
    to,
    cc,
    bcc,
    subject,
    html: htmlContent,
    attachments,
  };

  // Send the email and return the result
  return await transporter.sendMail(mailOptions);
}

/**
 * Creates an HTML email template with consistent styling
 */
export function createEmailTemplate(content: string): string {
  const logoUrl = "https://res.cloudinary.com/dp4eekfsh/image/upload/v1743059941/Black_and_White__X_Letter_Digital_Company_Logo_20250215_152846_0001-removebg-preview_1_1_z0pt1i.png";
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
      <!-- Logo Header -->
      <div style="background-color: #000000; padding: 20px; text-align: center;">
        <img src="${logoUrl}" alt="Eagle Marketing" style="height: 60px; width: auto;" />
      </div>
      <div style="padding: 20px 0;">
        ${content}
      </div>
      <div style="border-top: 2px solid #eaeaea; padding-top: 20px; margin-top: 20px; font-size: 12px; color: #777;">
        <p>© ${new Date().getFullYear()} Eagle Marketing. All rights reserved.</p>
      </div>
    </div>
  `;
}

/**
 * Specialized function for sending booking confirmations
 */
export async function sendBookingConfirmation(name: string, email: string, phone: string) {
  // Only send if email is provided
  if (!email) return null;
  
  const userContent = `
    <h2>Thank you for booking a call, ${name}!</h2>
    <p>We have received your request for a consultation with Eagle Marketing.</p>
    <p>Our team will contact you shortly to schedule your free strategy call.</p>
    <p>Your provided contact details:</p>
    <ul>
      <li>Phone: ${phone}</li>
      <li>Email: ${email}</li>
    </ul>
    <p>If you have any questions in the meantime, feel free to reply to this email.</p>
    <p>Best regards,<br>Eagle Marketing Team</p>
  `;

  return await sendEmail({
    to: email,
    subject: 'Thank You for Booking a Call with Eagle Marketing',
    htmlContent: createEmailTemplate(userContent),
  });
}

/**
 * Specialized function for sending booking notifications to admin
 */
export async function sendBookingNotification(name: string, email: string | undefined, phone: string) {
  const settings = await getEmailSettings();
  
  const adminContent = `
    <h2>New Call Booking Request</h2>
    <p>A new user has requested a consultation call.</p>
    <p>Details:</p>
    <ul>
      <li><strong>Name:</strong> ${name}</li>
      <li><strong>Phone:</strong> ${phone}</li>
      <li><strong>Email:</strong> ${email || 'Not provided'}</li>
    </ul>
  `;

  return await sendEmail({
    to: settings.user,
    subject: 'New Call Booking Request',
    htmlContent: createEmailTemplate(adminContent),
  });
}

/**
 * Specialized function for sending contact form confirmations
 */
export async function sendContactConfirmation(name: string, email: string, message: string) {
  // Only send if email is provided
  if (!email) return null;
  
  const userContent = `
    <h2>Thank you for contacting us, ${name}!</h2>
    <p>We have received your message at Eagle Marketing.</p>
    <p>Our team will review your inquiry and get back to you as soon as possible.</p>
    <p>Here's a copy of your message:</p>
    <div style="background-color: #f5f5f5; padding: 15px; border-left: 4px solid #ccc; margin: 15px 0; color: #333;">
      ${message}
    </div>
    <p>Best regards,<br>Eagle Marketing Team</p>
  `;

  return await sendEmail({
    to: email,
    subject: 'Thank You for Contacting Eagle Marketing',
    htmlContent: createEmailTemplate(userContent),
  });
}

/**
 * Specialized function for sending contact form notifications to admin
 */
export async function sendContactNotification(name: string, email: string, company: string, message: string) {
  const settings = await getEmailSettings();
  
  const adminContent = `
    <h2>New Contact Form Submission</h2>
    <p>A new user has submitted a contact form.</p>
    <p>Details:</p>
    <ul>
      <li><strong>Name:</strong> ${name}</li>
      <li><strong>Email:</strong> ${email}</li>
      <li><strong>Company:</strong> ${company || 'Not provided'}</li>
    </ul>
    <h3>Message:</h3>
    <div style="background-color: #f5f5f5; padding: 15px; border-left: 4px solid #ccc; margin: 15px 0; color: #333;">
      ${message}
    </div>
  `;

  return await sendEmail({
    to: settings.user,
    subject: 'New Contact Form Submission',
    htmlContent: createEmailTemplate(adminContent),
  });
}
