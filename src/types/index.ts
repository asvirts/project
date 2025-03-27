export interface Testimonial {
  id: string;
  name: string;
  email: string;
  company?: string;
  text: string;
  rating?: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  plan: 'free' | 'starter' | 'pro';
}