import React from 'react';
import { Star } from 'lucide-react';
import type { Testimonial } from '../types';

interface TestimonialDisplayProps {
  testimonials: Testimonial[];
}

export function TestimonialDisplay({ testimonials }: TestimonialDisplayProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {testimonials.map((testimonial) => (
        <div
          key={testimonial.id}
          className="bg-white rounded-lg shadow-md p-6 flex flex-col"
        >
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-semibold text-lg">
                {testimonial.name.charAt(0)}
              </span>
            </div>
            <div className="ml-4">
              <h3 className="font-semibold text-gray-800">{testimonial.name}</h3>
              {testimonial.company && (
                <p className="text-sm text-gray-600">{testimonial.company}</p>
              )}
            </div>
          </div>

          {testimonial.rating && (
            <div className="flex gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="w-5 h-5 text-yellow-400"
                  fill={star <= testimonial.rating! ? 'currentColor' : 'none'}
                />
              ))}
            </div>
          )}

          <p className="text-gray-700 flex-grow">{testimonial.text}</p>
          
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-500">
              {new Date(testimonial.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}