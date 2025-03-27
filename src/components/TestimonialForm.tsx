import React, { useState } from "react"
import { Star } from "lucide-react"
import { AlertCircle } from "lucide-react"

interface TestimonialFormProps {
  onSubmit: (data: {
    name: string
    email: string
    company?: string
    text: string
    rating?: number
  }) => void
}

export function TestimonialForm({ onSubmit }: TestimonialFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    text: "",
    rating: 5,
    consent: false
  })

  const [errors, setErrors] = useState<{
    name?: string
    email?: string
    text?: string
    consent?: string
  }>({})

  const validateForm = () => {
    const newErrors: typeof errors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (!formData.text.trim()) {
      newErrors.text = "Testimonial text is required"
    }

    if (!formData.consent) {
      newErrors.consent = "Please provide consent to submit your testimonial"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit({
        name: formData.name,
        email: formData.email,
        company: formData.company || undefined,
        text: formData.text,
        rating: formData.rating
      })
      // Reset form after successful submission
      setFormData({
        name: "",
        email: "",
        company: "",
        text: "",
        rating: 5,
        consent: false
      })
      setErrors({})
    }
  }

  const renderError = (error?: string) => {
    if (!error) return null
    return <div className="mt-1 text-sm text-red-600">{error}</div>
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-md"
    >
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">
        Share Your Experience
      </h2>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700"
          >
            Name *
          </label>
          <input
            type="text"
            id="name"
            required
            className={`mt-1 block w-full rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 ${
              errors.name ? "border-red-300" : "border-gray-300"
            }`}
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value })
              if (errors.name) {
                setErrors({ ...errors, name: undefined })
              }
            }}
          />
          {renderError(errors.name)}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            Email *
          </label>
          <input
            type="email"
            id="email"
            required
            className={`mt-1 block w-full rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 ${
              errors.email ? "border-red-300" : "border-gray-300"
            }`}
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value })
              if (errors.email) {
                setErrors({ ...errors, email: undefined })
              }
            }}
          />
          {renderError(errors.email)}
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-sm font-medium text-gray-700"
          >
            Company (Optional)
          </label>
          <input
            type="text"
            id="company"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            value={formData.company}
            onChange={(e) =>
              setFormData({ ...formData, company: e.target.value })
            }
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Rating
          </label>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className="text-yellow-400 hover:text-yellow-500 focus:outline-none"
                onClick={() => setFormData({ ...formData, rating: star })}
              >
                <Star
                  fill={star <= formData.rating ? "currentColor" : "none"}
                  className="w-6 h-6"
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="text"
            className="block text-sm font-medium text-gray-700"
          >
            Your Testimonial *
          </label>
          <textarea
            id="text"
            required
            rows={4}
            className={`mt-1 block w-full rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 ${
              errors.text ? "border-red-300" : "border-gray-300"
            }`}
            value={formData.text}
            onChange={(e) => {
              setFormData({ ...formData, text: e.target.value })
              if (errors.text) {
                setErrors({ ...errors, text: undefined })
              }
            }}
          />
          {renderError(errors.text)}
        </div>

        <div className="flex items-start">
          <div className="flex items-center h-5">
            <input
              type="checkbox"
              id="consent"
              className={`h-4 w-4 rounded focus:ring-blue-500 ${
                errors.consent
                  ? "border-red-300 text-red-600"
                  : "border-gray-300 text-blue-600"
              }`}
              checked={formData.consent}
              onChange={(e) => {
                setFormData({ ...formData, consent: e.target.checked })
                if (errors.consent) {
                  setErrors({ ...errors, consent: undefined })
                }
              }}
            />
          </div>
          <div className="ml-2">
            <label htmlFor="consent" className="text-sm text-gray-700">
              I agree that my testimonial can be displayed publicly
            </label>
            {renderError(errors.consent)}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          Submit Testimonial
        </button>
      </div>
    </form>
  )
}
