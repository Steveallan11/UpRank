import React from 'react'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

export default function TestimonialSection() {
  const testimonials = [
    {
      name: "Sarah Thompson",
      business: "Manchester Bakery",
      avatar: "ST",
      rating: 5,
      text: "I had no idea my website was so slow! UpRank explained everything in terms I actually understood. My Google rankings improved within 2 weeks!",
      result: "Moved from page 3 to page 1",
      color: "from-pink-400 to-purple-500"
    },
    {
      name: "Mike Chen",
      business: "Local Plumbing Services",
      avatar: "MC",
      rating: 5,
      text: "Finally, someone who explains SEO without making me feel like an idiot. The step-by-step guides were brilliant - even I could follow them!",
      result: "300% increase in website visitors",
      color: "from-blue-400 to-cyan-500"
    },
    {
      name: "Emma Williams",
      business: "Fitness Studio Owner",
      avatar: "EW",
      rating: 5,
      text: "The funny explanations made learning about SEO actually enjoyable. Who knew website optimization could be entertaining?",
      result: "Doubled online bookings",
      color: "from-green-400 to-teal-500"
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Real Results
            <span className="block text-2xl md:text-3xl text-cyan-400 font-normal mt-2">
              (From real people who actually exist)
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it - here's what happened when business owners 
            stopped ignoring their websites and started fixing them.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-6 rounded-xl relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4">
                <Quote className="h-6 w-6 text-cyan-400/30" />
              </div>
              
              {/* Avatar */}
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${testimonial.color} rounded-full flex items-center justify-center text-white font-bold mr-4`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-400">
                    {testimonial.business}
                  </div>
                </div>
              </div>
              
              {/* Rating */}
              <div className="flex items-center mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              
              {/* Testimonial Text */}
              <p className="text-gray-300 mb-4 leading-relaxed">
                "{testimonial.text}"
              </p>
              
              {/* Result */}
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                <div className="text-sm font-semibold text-green-400">
                  Result: {testimonial.result}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="glass-card p-8 rounded-xl max-w-2xl mx-auto">
            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-cyan-400 mb-2">500+</div>
                <div className="text-gray-300 text-sm">Websites Scanned</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-400 mb-2">94%</div>
                <div className="text-gray-300 text-sm">See Improvements</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">4.9★</div>
                <div className="text-gray-300 text-sm">Average Rating</div>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-700">
              <p className="text-gray-300 text-sm">
                Join hundreds of business owners who've stopped their websites from embarrassing them. 
                <span className="text-cyan-400 font-medium">Your competitors won't know what hit them.</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}