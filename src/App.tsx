import React, { useState } from 'react';
import { TestimonialForm } from './components/TestimonialForm';
import { TestimonialDisplay } from './components/TestimonialDisplay';
import type { Testimonial } from './types';

// Mock data for demonstration
const mockTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    company: 'Tech Solutions Inc.',
    text: 'This product has completely transformed how we handle our workflow. The efficiency gains have been remarkable, and the support team has been incredibly helpful throughout our onboarding process.',
    rating: 5,
    status: 'approved',
    createdAt: '2024-03-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael@example.com',
    company: 'Design Studio Co.',
    text: 'As a design agency, we were looking for a solution that would streamline our client feedback process. This tool exceeded our expectations with its intuitive interface and powerful features.',
    rating: 4,
    status: 'approved',
    createdAt: '2024-03-14T15:30:00Z',
  },
  {
    id: '3',
    name: 'Emma Wilson',
    email: 'emma@example.com',
    text: 'The customer service is outstanding! Every question I had was answered promptly and thoroughly. I highly recommend this service to anyone looking for a reliable solution.',
    rating: 5,
    status: 'approved',
    createdAt: '2024-03-13T09:15:00Z',
  },
];

function App() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(mockTestimonials);

  const handleSubmitTestimonial = (data: {
    name: string;
    email: string;
    company?: string;
    text: string;
    rating?: number;
  }) => {
    const newTestimonial: Testimonial = {
      id: Date.now().toString(),
      ...data,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    setTestimonials((prev) => [...prev, newTestimonial]);
    alert('Thank you for your testimonial! It will be reviewed and published soon.');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Customer Testimonials
          </h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <section>
            <TestimonialForm onSubmit={handleSubmitTestimonial} />
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              What Our Customers Say
            </h2>
            <TestimonialDisplay
              testimonials={testimonials.filter((t) => t.status === 'approved')}
            />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;