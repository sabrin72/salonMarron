import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Award, Heart, Leaf } from 'lucide-react';

export function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['100px', '-100px']);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const features = [
    {
      icon: Award,
      title: 'Qualité Premium',
      description: 'Grains sélectionnés avec soin provenant des meilleures plantations'
    },
    {
      icon: Heart,
      title: 'Fait avec Passion',
      description: 'Chaque boisson est préparée avec amour par nos baristas experts'
    },
    {
      icon: Leaf,
      title: 'Durable & Éthique',
      description: 'Engagement envers le commerce équitable et la durabilité'
    }
  ];

  return (
    <section ref={ref} className="relative py-32 bg-[#FFF8F0] overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <motion.div 
          style={{ y }}
          className="absolute top-20 right-10 w-96 h-96 bg-[#6B4423] rounded-full blur-3xl"
        />
        <motion.div 
          style={{ y: useTransform(scrollYProgress, [0, 1], ['-100px', '100px']) }}
          className="absolute bottom-20 left-10 w-96 h-96 bg-[#8B6F47] rounded-full blur-3xl"
        />
      </div>

      <motion.div 
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Image with 3D Effect */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <motion.div
              whileHover={{ rotateY: 5, rotateX: 5 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <img 
                src="https://images.unsplash.com/photo-1663911278520-0fa05ff61eaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzY4NjUxMjAzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Coffee beans"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/60 to-transparent" />
            </motion.div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="text-5xl md:text-6xl mb-6 text-[#2C1810]"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              Notre Histoire
            </motion.h2>
            <motion.p 
              className="text-lg text-[#6B4423] mb-8 leading-relaxed"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              Depuis 2000, nous créons une expérience café exceptionnelle. Notre passion pour la perfection 
              se reflète dans chaque grain torréfié, chaque pâtisserie fraîchement préparée, et chaque 
              sourire partagé avec nos clients.
            </motion.p>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ x: 50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 group"
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                    className="p-3 bg-[#8B6F47] rounded-xl text-[#FFF8F0] group-hover:bg-[#6B4423] transition-colors"
                  >
                    <feature.icon className="w-6 h-6" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl mb-1 text-[#2C1810]">{feature.title}</h3>
                    <p className="text-[#6B4423]/80">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
