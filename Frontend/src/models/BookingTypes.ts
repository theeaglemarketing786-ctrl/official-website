export interface Booking {
  _id?: string;
  name: string;
  phone: string;
  email: string;
  status: 'pending' | 'attended' | 'completed' | 'cancelled';
  createdAt: Date;
}
