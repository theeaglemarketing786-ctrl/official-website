import { Schema, models, model } from 'mongoose';

/**
 * Interface defining the structure of a contact submission
 */
export interface IContact {
  name: string;
  email: string;
  company: string;
  message: string;
  status: 'new' | 'in-progress' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Mongoose schema for Contact model
 * Handles contact form submissions from the website
 */
const contactSchema = new Schema<IContact>(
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
    company: {
      type: String,
      default: ''
    },
    message: {
      type: String,
      required: true
    },
    
    // Status tracking for CRM
    status: {
      type: String,
      enum: ['new', 'in-progress', 'completed'],
      default: 'new'
    }
  },
  {
    timestamps: true
  }
);

// Create model (or use existing one)
const Contact = models.Contact || model<IContact>('Contact', contactSchema);

export default Contact;
