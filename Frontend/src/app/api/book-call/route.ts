import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { sendWhatsAppMessage, sendWhatsAppTextMessage } from '@/lib/whatsapp';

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
      email: email || '', // Make email optional
      status: 'pending', // pending, confirmed, completed, cancelled
      createdAt: new Date()
    };
    
    const result = await db.collection('bookings').insertOne(booking);
    
    // Create greeting message
    const message = `Hello ${name}, thank you for booking a call with Eagle Marketing! Our team will contact you shortly to schedule your consultation.`;
    
    try {
      // First try to send using a template
      const whatsappResponse = await sendWhatsAppMessage(phone);
      console.log('WhatsApp template message sent:', whatsappResponse);
    } catch (whatsappError) {
      console.error('Error sending template message:', whatsappError);
      
      // Fallback to text message if template fails
      try {
        const textResponse = await sendWhatsAppTextMessage(phone, message);
        console.log('WhatsApp text message sent:', textResponse);
      } catch (textError) {
        console.error('Error sending text message:', textError);
        // Continue process even if WhatsApp message fails
      }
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
