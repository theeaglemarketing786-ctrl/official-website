import { Schema, models, model, Types } from 'mongoose';

/**
 * Interface for booking document
 * Used for scheduling calls and consultation requests
 */
export interface IBooking {
  name: string;
  email: string;
  phone: string;
  status: 'pending' | 'attended' | 'completed' | 'cancelled';
  message?: string;
  service?: {
    name: string;
    price: number;
  };
  accountCreated: boolean;
  accountId?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Mongoose schema for Booking model
 * Handles call booking data from website and tracks account creation
 */
const bookingSchema = new Schema<IBooking>(
  {
    // Contact information
    name: { 
      type: String, 
      required: true 
    },
    email: { 
      type: String, 
      required: true
    },
    phone: { 
      type: String, 
      required: true 
    },
    
    // Optional message or notes
    message: {
      type: String,
      default: ''
    },
    
    // Status tracking
    status: { 
      type: String, 
      enum: ['pending', 'attended', 'completed', 'cancelled'],
      default: 'pending'
    },
    
    // Service information (if specified at booking time)
    service: {
      name: String,
      price: Number
    },
    
    // Account creation tracking for CRM
    accountCreated: {
      type: Boolean,
      default: false
    },
    accountId: {
      type: Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { 
    timestamps: true 
  }
);

// Create model (or use existing one)
const Booking = models.Booking || model<IBooking>('Booking', bookingSchema);

export default Booking;
