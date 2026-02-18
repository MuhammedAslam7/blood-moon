interface Package {
  id: number
  name: string
  price: string
  features: string[]
  popular?: boolean
}

const packages: Package[] = [
  {
    id: 1,
    name: 'Explorer',
    price: '$49',
    features: [
      'Accommodation',
      'Daily breakfast',
      'Basic tours',
      'Airport transfer',
    ],
  },
  {
    id: 2,
    name: 'Adventurer',
    price: '$99',
    features: [
      'All Explorer benefits',
      'Meals included',
      'Activity packages',
      'Guide services',
      'Insurance coverage',
    ],
    popular: true,
  },
  {
    id: 3,
    name: 'Premium',
    price: '$149',
    features: [
      'All Adventurer benefits',
      'Luxury accommodation',
      'VIP experiences',
      '24/7 support',
      'Travel insurance',
      'Airport lounge access',
    ],
  },
]

export default function Packages() {
  return (
    <section id="packages" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">Travel Packages</h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Choose the perfect package for your budget and travel style
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-lg p-8 transition transform hover:scale-105 ${
                pkg.popular
                  ? 'bg-blue-600 text-white shadow-2xl ring-2 ring-blue-400'
                  : 'bg-gray-50 text-gray-900 shadow-md border border-gray-200'
              }`}
            >
              {pkg.popular && (
                <div className="text-sm font-bold bg-yellow-400 text-gray-900 py-1 px-3 rounded-full inline-block mb-4">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
              <div className="text-4xl font-bold mb-6">{pkg.price}<span className="text-lg">/day</span></div>
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className={`text-xl ${pkg.popular ? 'text-yellow-300' : 'text-blue-600'}`}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-2 px-4 rounded font-bold transition ${
                  pkg.popular
                    ? 'bg-white text-blue-600 hover:bg-gray-100'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                Select Package
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
