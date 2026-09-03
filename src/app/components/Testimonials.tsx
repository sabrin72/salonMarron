import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Amar Hamici',
      role: 'Client régulier',
      comment: 'Le meilleur café de la ville ! L\'ambiance est chaleureuse et les pâtisseries sont divines.',
      rating: 5,
    },
    {
      name: 'Zakaria Lesghir',
      role: 'Amateur de café',
      comment: 'Une expérience unique à chaque visite. Les baristas sont passionnés et ça se sent dans chaque tasse.',
      rating: 5,
    },
    {
      name: 'Zohir Boukantar',
      role: 'Food blogger',
      comment: 'Un véritable joyau caché ! Les viennoiseries sont fraîches et la qualité est incomparable.',
      rating: 5,
    },
  ];

  return (
    <section className="py-32 bg-[#FFF8F0] relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#6B4423] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#8B6F47] rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-4 text-[#2C1810]">Témoignages</h2>
          <p className="text-xl text-[#6B4423]">Ce que nos clients disent de nous</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateX: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.2,
                type: 'spring'
              }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -15, 
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-shadow relative"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Quote Icon */}
              <motion.div
                animate={{ 
                  rotate: [0, 5, 0, -5, 0],
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-4 -left-4 bg-[#6B4423] rounded-full p-4"
              >
                <Quote className="w-6 h-6 text-[#FFF8F0]" />
              </motion.div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ delay: index * 0.2 + i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Star className="w-5 h-5 fill-[#FFB800] text-[#FFB800]" />
                  </motion.div>
                ))}
              </div>

              <p className="text-[#6B4423] mb-6 italic leading-relaxed">
                "{testimonial.comment}"
              </p>

              <div className="border-t border-[#E8D5C4] pt-4">
                <p className="text-[#2C1810] mb-1">{testimonial.name}</p>
                <p className="text-sm text-[#8B6F47]">{testimonial.role}</p>
              </div>

              {/* 3D Corner Accent */}
              <motion.div
                whileHover={{ scale: 1.5, rotate: 45 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-[#8B6F47]/20 to-transparent rounded-tl-full"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
