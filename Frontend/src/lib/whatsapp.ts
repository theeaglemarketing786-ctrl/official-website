/**
 * WhatsApp Business API integration using Meta's Graph API
 */

/**
 * Sends a WhatsApp message to the specified phone number using the hello_world template
 * 
 * @param phone - The recipient's phone number with country code
 * @param name - The recipient's name (not used in hello_world template)
 * @returns Promise resolving to the API response
 */
export async function sendWhatsAppMessage(phone: string) {
  const token = process.env.WHATSAPP_API_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  
  if (!token || !phoneNumberId) {
    throw new Error('WhatsApp API credentials not configured');
  }
  
  // Remove '+' from the beginning of the phone number if present
  const formattedPhone = phone.startsWith('+') ? phone.substring(1) : phone;
  
  try {
    const response = await fetch(`https://graph.facebook.com/v22.0/${phoneNumberId}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: formattedPhone,
        type: "template",
        template: {
          name: "hello_world",
          language: {
            code: "en_US"
          }
        }
      }),
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      console.error('WhatsApp API error:', errorData);
      throw new Error(`WhatsApp API error: ${errorData.error?.message || 'Unknown error'}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error sending WhatsApp message:', error);
    throw error;
  }
}

/**
 * Alternative function to send a simple text message if templates aren't set up
 */
export async function sendWhatsAppTextMessage(phone: string, text: string) {
  const token = process.env.WHATSAPP_API_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  
  if (!token || !phoneNumberId) {
    throw new Error('WhatsApp API credentials not configured');
  }
  
  // Remove '+' from the beginning of the phone number if present
  const formattedPhone = phone.startsWith('+') ? phone.substring(1) : phone;
  
  try {
    const response = await fetch(`https://graph.facebook.com/v22.0/${phoneNumberId}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: formattedPhone,
        type: "text",
        text: {
          preview_url: false,
          body: text
        }
      }),
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      console.error('WhatsApp API error:', errorData);
      throw new Error(`WhatsApp API error: ${errorData.error?.message || 'Unknown error'}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error sending WhatsApp text message:', error);
    throw error;
  }
}
