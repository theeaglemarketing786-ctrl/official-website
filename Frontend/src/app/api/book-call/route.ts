import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { sendBookingConfirmation, sendBookingNotification } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const { name, phone, email } = await request.json();

    // Validate input
    if (!name || !phone) {
      return NextResponse.json(
        { message: 'Name and phone number are required' },
        { status: 400 }
      );
    }

    // Validate phone number format (basic check)
    if (!phone.match(/^\+[1-9]\d{1,14}$/)) {
      return NextResponse.json(
        { message: 'Invalid phone number format. Please include country code (e.g., +911234567890)' },
        { status: 400 }
      );
    }

    // Connect to MongoDB
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB || 'eagle_marketing');
    
    // Store booking in MongoDB with simplified fields
    const booking = {
      name,
      phone,
      email: email,
      status: 'pending', // pending, confirmed, completed, cancelled
      createdAt: new Date()
    };
    
    const result = await db.collection('bookings').insertOne(booking);
    
    try {
      // Send email notifications using our utility functions
      if (email) {
        // Send confirmation to the user if they provided an email
        const userEmailResponse = await sendBookingConfirmation(name, email, phone);
        console.log('User confirmation email sent:', userEmailResponse?.messageId);
      }
      
      // Always send notification to admin
      const adminEmailResponse = await sendBookingNotification(name, email, phone);
      console.log('Admin notification email sent:', adminEmailResponse?.messageId);
    } catch (emailError) {
      console.error('Error sending email notification:', emailError);
      // Continue process even if email sending fails
    }
    
    console.log(`Booking stored in MongoDB with ID: ${result.insertedId}`);

    // Return success response
    return NextResponse.json({ 
      success: true,
      message: 'Booking saved successfully',
      bookingId: result.insertedId
    });
    
  } catch (error) {
    console.error('Error processing booking:', error);
    return NextResponse.json(
      { message: 'Failed to process booking' },
      { status: 500 }
    );
  }
}
