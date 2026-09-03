import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function Gallery() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const images = [
    {
      url: 'https://images.unsplash.com/photo-1508088405209-fbd63b6a4f50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3ByZXNzbyUyMGN1cHxlbnwxfHx8fDE3Njg1NjUyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Espresso'
    },
    {
      url: 'https://images.unsplash.com/photo-1679449223735-444c4f71f0dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBwYXN0cnklMjBjcm9pc3NhbnR8ZW58MXx8fHwxNzY4NjEyMTgxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Croissant'
    },
    {
      url: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjB0ZWF8ZW58MXx8fHwxNzY4NjQwOTYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Herbal Tea'
    },
    {
      url: 'https://images.unsplash.com/photo-1601034693303-8f8848f3ffa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWtlcnklMjB2aWVubm9pc2VyaWV8ZW58MXx8fHwxNzY4NjY3NTYwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Bakery'
    },
  ];

  return (
    <section ref={ref} className="py-32 bg-[#2C1810] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-4 text-[#F5E6D3]">Galerie</h2>
          <p className="text-xl text-[#E8D5C4]">Découvrez nos créations</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {images.map((image, index) => {
            const yOffset = useTransform(
              scrollYProgress,
              [0, 1],
              [index % 2 === 0 ? -50 : 50, index % 2 === 0 ? 50 : -50]
            );

            return (
              <motion.div
                key={index}
                style={{ y: yOffset }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  rotateX: 5,
                  transition: { duration: 0.3 }
                }}
                className="relative group overflow-hidden rounded-3xl shadow-2xl"
              >
                <div className="relative h-96 overflow-hidden">
                  <motion.img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  
                  {/* Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/90 via-[#2C1810]/50 to-transparent flex items-end justify-center pb-8"
                  >
                    <motion.p
                      initial={{ y: 20, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      className="text-2xl text-[#F5E6D3]"
                    >
                      {image.alt}
                    </motion.p>
                  </motion.div>

                  {/* 3D Border Effect */}
                  <motion.div
                    className="absolute inset-0 border-4 border-[#8B6F47] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ transform: 'translateZ(10px)' }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
