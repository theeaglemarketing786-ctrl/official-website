export interface Contact {
  _id?: string;
  name: string;
  email: string;
  company: string;
  message: string;
  status: 'new' | 'in-progress' | 'completed';
  createdAt: Date;
}
