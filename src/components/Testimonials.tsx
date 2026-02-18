interface Testimonial {
  id: number
  name: string
  destination: string
  rating: number
  comment: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    destination: 'Tropical Paradise',
    rating: 5,
    comment:
      'Best trip ever! Amazing beaches and incredible value for money. The guides were knowledgeable and friendly.',
  },
  {
    id: 2,
    name: 'Michael Chen',
    destination: 'Ancient Wonders',
    rating: 5,
    comment:
      'Explored ancient temples and learned so much about the culture. Every penny was worth it!',
  },
  {
    id: 3,
    name: 'Emma Davis',
    destination: 'Urban Adventure',
    rating: 4,
    comment:
      'Had a fantastic time exploring the city. Great nightlife, good food, and perfect budget-friendly accommodations.',
  },
  {
    id: 4,
    name: 'James Wilson',
    destination: 'Desert Explorer',
    rating: 5,
    comment:
      'An adventure of a lifetime! The desert landscapes were breathtaking. Highly recommend to all adventurers!',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">Traveler Reviews</h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          See what our happy travelers have to say
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((review) => (
            <div key={review.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{review.name}</h3>
                  <p className="text-sm text-blue-600 font-semibold">{review.destination}</p>
                </div>
                <div className="flex gap-1">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">
                      ★
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-gray-600 italic">"{review.comment}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
