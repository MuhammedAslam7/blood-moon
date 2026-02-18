import { Sparkles, Shield, Diamond, Home, Heart, Globe, Moon } from 'lucide-react'

// Define proper type for feature items
interface Feature {
  id: number;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    id: 1,
    icon: Sparkles,
    title: 'Personalized Travel Experiences',
    description:
      'We don\'t believe in one-size-fits-all trips. Every itinerary is carefully customized to match your interests, budget, and travel style.',
  },
  {
    id: 2,
    icon: Shield,
    title: 'Trusted Planning, Stress-Free Travel',
    description:
      'From destination selection to hotels, transport, and activities, we take care of every detail so you can travel with peace of mind.',
  },
  {
    id: 3,
    icon: Diamond,
    title: 'Honest Pricing & Clear Communication',
    description:
      'No hidden charges, no last-minute surprises. What we promise is exactly what you get.',
  },
  {
    id: 4,
    icon: Home,
    title: 'Handpicked Destinations & Stays',
    description:
      'We carefully select destinations, hotels, and experiences that offer comfort, safety, and authentic local experiences.',
  },
  {
    id: 5,
    icon: Heart,
    title: 'Customer-First Approach',
    description:
      'Your satisfaction matters to us. Our team is always available to support you before, during, and after your journey.',
  },
  {
    id: 6,
    icon: Globe,
    title: 'Create Lasting Memories',
    description:
      'You don\'t just visit places—you create stories, capture emotions, and return with memories that last a lifetime.',
  },
]

export default function WhyChooseUs() {
  return (
    <section id='why' className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Decorative Elements */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNGgydjJoLTJ2LTJ6bS0yIDJ2LTJoLTJ2Mmgyem0wLTJ2LTJoMnYyaC0yem0yLTJoMnYyaC0ydi0yem0wIDZ2LTJoMnYyaC0yem0wIDJ2Mmg0di00aC0ydjJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-20">

          <div className="inline-flex items-center justify-center p-2 w-24 h-24 mb-6 rounded-full bg-white shadow-2xl">
            <img src='/images/BLOOD_MOON_LOGO_page-0001-removebg-preview.png' alt="Blood Moon Holidays Logo" className="w-auto" />
          </div>
          
          <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Why Blood Moon Holidays?
          </h2>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <p className="text-xl text-gray-200 leading-relaxed">
              At Blood Moon Holidays, we believe every journey should feel <span className="text-amber-400 font-semibold">special</span>, <span className="text-amber-400 font-semibold">meaningful</span>, and <span className="text-amber-400 font-semibold">unforgettable</span>—just like a rare Blood Moon in the night sky.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              A Blood Moon symbolizes unique moments, powerful experiences, and memories that stay with you forever. That is exactly what we aim to create for every traveler who chooses us.
            </p>
          </div>
        </div>

        {/* What Makes Us Different */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">
              What Makes Us Different
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-amber-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div 
                  key={feature.id}
                  className="group relative bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:bg-white/15 hover:border-amber-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-amber-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative">
                    <div className="inline-flex items-center justify-center w-16 h-16 mb-5 rounded-xl bg-gradient-to-br from-red-500/20 to-amber-500/20 group-hover:from-red-500 group-hover:to-amber-500 transition-all duration-300">
                      <Icon className="w-8 h-8 text-amber-400 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                    </div>
                    
                    <h4 className="text-xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors duration-300">
                      {feature.title}
                    </h4>
                    
                    <p className="text-gray-300 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Promise Section */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-amber-600 rounded-3xl blur-xl opacity-30"></div>
          
          <div className="relative bg-gradient-to-br from-red-900 via-red-800 to-amber-700 rounded-3xl p-12 md:p-16 text-center shadow-2xl border border-red-500/30">
            <div className="max-w-4xl mx-auto">
              <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-white/20">
                <Globe className="w-8 h-8 text-white" strokeWidth={1.5} />
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Our Promise
              </h3>
              
              <p className="text-xl md:text-2xl text-white/95 leading-relaxed mb-10 font-light">
                With Blood Moon Holidays, you don't just visit places—you create stories, capture emotions, and return with memories that last a lifetime.
              </p>
              
              <div className="space-y-4">
                <div className="inline-block bg-white/10 backdrop-blur-sm px-8 py-3 rounded-full border border-white/30">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-white" strokeWidth={1.5} />
                    <p className="text-lg md:text-xl font-semibold text-white">
                      Travel under the magic of the Blood Moon
                    </p>
                  </div>
                </div>
                
                <div className="inline-block bg-white/10 backdrop-blur-sm px-8 py-3 rounded-full border border-white/30 mx-2">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-white" strokeWidth={1.5} />
                    <p className="text-lg md:text-xl font-semibold text-white">
                      Travel with confidence
                    </p>
                  </div>
                </div>
                
                <div className="inline-block bg-white/10 backdrop-blur-sm px-8 py-3 rounded-full border border-white/30">
                  <div className="flex items-center gap-3">
                    <Moon className="w-5 h-5 text-white" strokeWidth={1.5} />
                    <p className="text-lg md:text-xl font-semibold text-white">
                      Travel with Blood Moon Holidays
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}