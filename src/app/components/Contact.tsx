import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Contact() {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Adresse',
      details: ['Rue Mohamed Kaci', '16081 Baba Hassen, Algérie']
    },
    {
      icon: Phone,
      title: 'Téléphone',
      details: ['+213 550 03 22 06']
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['salonmarron@coffee.com']
    },
    {
      icon: Clock,
      title: 'Horaires',
      details: ['Dim-Sam: 6h-22h']
    }
  ];

  return (
    <section className="py-32 bg-gradient-to-b from-[#E8D5C4] to-[#F5E6D3] relative overflow-hidden">
      {/* Decorative Elements */}
      <motion.div
        animate={{ 
          rotate: 360,
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-10 right-10 w-64 h-64 bg-[#8B6F47]/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ 
          rotate: -360,
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-10 left-10 w-64 h-64 bg-[#6B4423]/10 rounded-full blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-4 text-[#2C1810]">Contactez-nous</h2>
          <p className="text-xl text-[#6B4423]">Nous serions ravis de vous accueillir</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateY: -20 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: 'spring'
              }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -10,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-shadow"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <motion.div
                whileHover={{ 
                  rotate: 360,
                  scale: 1.2
                }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#6B4423] to-[#8B6F47] rounded-2xl mb-4 text-[#FFF8F0]"
              >
                <info.icon className="w-8 h-8" />
              </motion.div>
              
              <h3 className="text-xl mb-3 text-[#2C1810]">{info.title}</h3>
              
              {info.details.map((detail, idx) => (
                <p key={idx} className="text-[#6B4423]/80">
                  {detail}
                </p>
              ))}
            </motion.div>
          ))}
        </div>

       {/* Interactive Map */}
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.4 }}
  viewport={{ once: true }}
  className="mt-16 rounded-3xl overflow-hidden shadow-2xl h-96"
>
  <iframe
    title="Localisation - Rue Mohamed Kaci, Baba Hassen"
    src="https://www.google.com/maps?q=Rue+Mohamed+Kaci,+Baba+Hassen,+Alger&output=embed"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    loading="lazy"
    allowFullScreen
    referrerPolicy="no-referrer-when-downgrade"
  />
</motion.div>
      </div>
    </section>
  );
}
