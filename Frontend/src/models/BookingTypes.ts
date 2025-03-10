export interface Booking {
  _id?: string;
  name: string;
  phone: string;
  email: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: Date;
}
