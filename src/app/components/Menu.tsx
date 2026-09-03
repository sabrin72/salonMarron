import { motion } from 'motion/react';
import { Coffee, Leaf, Croissant, Cake, Wine } from 'lucide-react';
import { useState } from 'react';

export function Menu() {
  const [activeCategory, setActiveCategory] = useState('coffee');

  const categories = [
    { id: 'coffee', name: 'Café', icon: Coffee },
    { id: 'tizanes', name: 'Tisanes', icon: Leaf },
    { id: 'patisserie', name: 'Pâtisserie', icon: Cake },
    { id: 'viennoiserie', name: 'Viennoiserie', icon: Croissant },
    { id: 'boissons', name: 'Boissons', icon: Wine },
  ];

  const menuItems = {
    coffee: [
      { name: 'Espresso', price: '200DA', description: 'Intense et aromatique' },
      { name: 'Cappuccino', price: '200DA', description: 'Onctueux et crémeux' },
      { name: 'Latte', price: '200DA', description: 'Doux et velouté' },
      { name: 'Americano', price: '200DA', description: 'Classique et équilibré' },
      { name: 'Flat White', price: '200DA', description: 'Riche et smooth' },
      { name: 'Mocha', price: '200DA', description: 'Chocolaté et gourmand' },
    ],
    tizanes: [
      { name: 'Menthe Fraîche', price: '200DA', description: 'Rafraîchissante et digestive' },
      { name: 'Camomille', price: '200DA', description: 'Apaisante et relaxante' },
      { name: 'Thé Vert', price: '200DA', description: 'Antioxydant et tonifiant' },
      { name: 'Rooibos Vanille', price: '200DA', description: 'Doux et parfumé' },
      { name: 'Hibiscus', price: '200DA', description: 'Fruité et vitaminé' },
      { name: 'Earl Grey', price: '200DA', description: 'Bergamote et élégance' },
    ],
    patisserie: [
      { name: 'Éclair au Chocolat', price: '200DA', description: 'Ganache onctueuse' },
      { name: 'Tarte Citron', price: '200DA', description: 'Acidulée et meringuée' },
      { name: 'Macaron', price: '200DA', description: 'Croquant et fondant' },
      { name: 'Mille-feuille', price: '200DA', description: 'Feuilletage croustillant' },
      { name: 'Paris-Brest', price: '200DA', description: 'Praliné noisette' },
      { name: 'Fraisier', price: '200DA', description: 'Mousseline vanille' },
    ],
    viennoiserie: [
      { name: 'Croissant', price: '200DA', description: 'Beurre français' },
      { name: 'Pain au Chocolat', price: '200DA', description: 'Double chocolat' },
      { name: 'Pain aux Raisins', price: '200DA', description: 'Crème pâtissière' },
      { name: 'Chausson aux Pommes', price: '200DA', description: 'Compote maison' },
      { name: 'Brioche', price: '200DA', description: 'Moelleuse et dorée' },
      { name: 'Palmier', price: '200DA', description: 'Caramélisé' },
    ],
    boissons: [
      { name: 'Chocolat Chaud', price: '200DA', description: 'Onctueux et réconfortant' },
      { name: 'Smoothie Fruits Rouges', price: '200DA', description: 'Frais et vitaminé' },
      { name: 'Jus d\'Orange Pressé', price: '200DA', description: '100% naturel' },
      { name: 'Limonade Maison', price: '200DA', description: 'Citron et menthe' },
      { name: 'Milkshake Vanille', price: '200DA', description: 'Crémeux et gourmand' },
      { name: 'Chai Latte', price: '200DA', description: 'Épicé et parfumé' },
    ],
  };

  return (
    <section id="menu" className="py-32 bg-gradient-to-b from-[#F5E6D3] to-[#E8D5C4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-4 text-[#2C1810]">Notre Menu</h2>
          <p className="text-xl text-[#6B4423]">Une sélection raffinée pour tous les goûts</p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotateZ: 2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all ${
                activeCategory === category.id
                  ? 'bg-[#6B4423] text-[#FFF8F0] shadow-lg'
                  : 'bg-white text-[#6B4423] hover:bg-[#FFF8F0]'
              }`}
            >
              <category.icon className="w-5 h-5" />
              <span className="text-lg">{category.name}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Items Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
            <motion.div
              key={item.name}
              layout
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.05,
                type: 'spring',
                stiffness: 100
              }}
              whileHover={{ 
                y: -10, 
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl text-[#2C1810]">{item.name}</h3>
                <motion.span 
                  className="text-xl text-[#6B4423]"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                >
                  {item.price}
                </motion.span>
              </div>
              <p className="text-[#6B4423]/70">{item.description}</p>
              
              {/* Decorative corner */}
              <motion.div
                className="absolute bottom-0 right-0 w-16 h-16 bg-[#8B6F47]/10 rounded-tl-full"
                whileHover={{ scale: 1.5 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
