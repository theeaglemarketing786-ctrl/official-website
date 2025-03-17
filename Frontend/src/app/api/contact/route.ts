import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { sendContactConfirmation, sendContactNotification } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const { name, email, company, message } = await request.json();

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { message: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: 'Please provide a valid email address' },
        { status: 400 }
      );
    }

    // Connect to MongoDB
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB || 'eagle_marketing');
    
    // Store contact in MongoDB
    const contact = {
      name,
      email,
      company: company || '', // Company is optional
      message,
      status: 'new', // Set default status as 'new'
      createdAt: new Date()
    };
    
    const result = await db.collection('contacts').insertOne(contact);
    
    console.log(`Contact form submission stored in MongoDB with ID: ${result.insertedId}`);

    try {
      // Send email confirmation to the user
      await sendContactConfirmation(name, email, message);
      
      // Send notification to admin
      await sendContactNotification(name, email, company, message);
      
      console.log('Contact confirmation emails sent successfully');
    } catch (emailError) {
      // Log email errors but don't fail the request
      console.error('Error sending contact emails:', emailError);
    }

    // Return success response
    return NextResponse.json({ 
      success: true,
      message: 'Message sent successfully. We will contact you soon!',
      contactId: result.insertedId
    });
    
  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { message: 'Failed to process your message. Please try again later.' },
      { status: 500 }
    );
  }
}
