'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    id: 'faq-1',
    question: 'What is included in your tour packages?',
    answer:
      'Our tour packages include accommodation, guided tours, transportation, and daily breakfast. Some packages may include meals, activities, and special experiences depending on your chosen itinerary. We can customize packages based on your preferences.',
  },
  {
  id: 'faq-2',
  question: 'How do I book a tour package?',
  answer:
    'To book a tour package, you can contact our team directly using the contact details provided on this website. Simply reach out via phone, WhatsApp, or email, share your preferred destination and travel dates, and our travel experts will guide you through the booking process.',
},

  {
    id: 'faq-5',
    question: 'Is travel insurance included?',
    answer:
      'Travel insurance is optional and available at additional cost. We strongly recommend purchasing it for international trips. We partner with reputable insurance companies to provide comprehensive coverage including medical emergencies, trip cancellation, and baggage loss.',
  },
  {
    id: 'faq-6',
    question: 'What is the best time to visit Kerala and Tamil Nadu?',
    answer:
      'Kerala is best visited from September to March when the weather is cool and pleasant. Tamil Nadu can be visited year-round, but October to February is ideal. Monsoon season (June-August) offers lush landscapes if you enjoy rain and are on a budget.',
  },
  {
    id: 'faq-8',
    question: 'Are group discounts available?',
    answer:
      'Yes! We offer attractive discounts for group bookings of 6 or more people. Please contact our team with your group size, preferred destination, and travel dates for a customized group quotation.',
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 md:py-32 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block px-4 py-1 mb-4 text-sm font-semibold text-blue-600 bg-blue-50 rounded-full">
            Got Questions?
          </span>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 leading-tight">
            Frequently Asked
            <br />
            <span className="text-blue-600">Questions</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about our tour packages and travel services
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 md:space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              className="group rounded-xl border border-gray-200 bg-white overflow-hidden transition-all duration-300 hover:border-blue-300 hover:shadow-lg"
            >
              {/* Question Button */}
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full flex items-start justify-between p-6 md:p-7 text-left group-hover:bg-gradient-to-r group-hover:from-blue-50/50 group-hover:to-transparent transition-colors duration-300"
              >
                <div className="flex items-start gap-4 flex-1">
                  <div className="text-blue-600 font-bold text-lg md:text-xl pt-1 min-w-fit">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <span className="text-lg md:text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 text-balance">
                    {faq.question}
                  </span>
                </div>
                <div className="flex-shrink-0 ml-4 pt-1">
                  <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-blue-100 flex items-center justify-center transition-all duration-300 group-hover:bg-blue-600">
                    {openId === faq.id ? (
                      <Minus size={18} className="text-blue-600 group-hover:text-white transition-colors" />
                    ) : (
                      <Plus size={18} className="text-blue-600 group-hover:text-white transition-colors" />
                    )}
                  </div>
                </div>
              </button>

              {/* Answer */}
              {openId === faq.id && (
                <div className="px-6 md:px-7 pb-6 md:pb-7 border-t border-gray-100 bg-gradient-to-br from-gray-50/50 to-blue-50/30 animate-in fade-in duration-300">
                  <div className="ml-10">
                    <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Section */}
        {/* <div className="mt-16 md:mt-20 p-8 md:p-10 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center shadow-lg">
          <h3 className="text-2xl md:text-3xl font-bold mb-3">Still have questions?</h3>
          <p className="text-blue-100 mb-6 text-lg">
            Our travel experts are here to help you plan your perfect journey
          </p>
          <button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold py-3 px-8 rounded-lg transition-all duration-300 hover:shadow-lg active:scale-95">
            Get In Touch
          </button>
        </div> */}
      </div>
    </section>
  );
}
