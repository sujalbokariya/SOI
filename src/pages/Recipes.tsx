import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Clock, Users, ChefHat, Star } from 'lucide-react';

const Recipes = () => {
  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [recipesRef, recipesInView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const recipes = [
    {
      id: 1,
      title: "Crispy Masala Dosa with Coconut Chutney",
      description: "Traditional South Indian fermented crepe made with perfect blend of rice and lentils, cooked to golden perfection in Mirai refined oil.",
      image: "https://images.unsplash.com/photo-1630383249896-424e482df921?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      cookTime: "45 mins",
      serves: "4 people",
      difficulty: "Medium",
      rating: 4.8,
      ingredients: [
        "2 cups rice", "1 cup urad dal", "1/2 tsp fenugreek seeds",
        "Salt to taste", "3 tbsp Mirai refined oil", "Fresh coconut for chutney"
      ],
      instructions: [
        "Soak rice and dal separately for 6 hours",
        "Grind to smooth batter and ferment overnight",
        "Heat pan with Mirai oil and spread batter thin",
        "Cook until golden and crispy",
        "Serve hot with coconut chutney"
      ]
    },
    {
      id: 2,
      title: "Rajasthani Dal Baati Churma",
      description: "Authentic Rajasthani delicacy featuring baked wheat balls served with spiced lentils and sweet churma, enhanced with pure Mirai oil.",
      image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      cookTime: "90 mins",
      serves: "6 people",
      difficulty: "Hard",
      rating: 4.9,
      ingredients: [
        "2 cups wheat flour", "1 cup mixed dal", "1/2 cup ghee",
        "4 tbsp Mirai refined oil", "Jaggery", "Cardamom powder"
      ],
      instructions: [
        "Knead flour with oil to make stiff dough",
        "Shape into balls and bake until golden",
        "Prepare spiced dal with aromatic tempering",
        "Make churma with crushed baati and jaggery",
        "Serve hot with generous ghee drizzle"
      ]
    },
    {
      id: 3,
      title: "Bengali Curry",
      description: "Delicate Bengali curry with potatoes in aromatic mustard oil base, perfected with Mirai's premium cooking oil for authentic taste.",
      image: "https://plus.unsplash.com/premium_photo-1726783359110-de1b5d04179c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      cookTime: "35 mins",
      serves: "4 people",
      difficulty: "Medium",
      rating: 4.7,
      ingredients: [
        "500g fillets", "2 potatoes", "1 tsp turmeric",
        "3 tbsp Mirai mustard oil", "Panch phoron", "Green chilies"
      ],
      instructions: [
        "Marinate fish with turmeric and salt",
        "Fry fish and potatoes in Mirai oil",
        "Prepare tempering with panch phoron",
        "Add tomatoes and spices for gravy",
        "Simmer until flavors blend perfectly"
      ]
    },
    {
      id: 4,
      title: "Punjabi Chole Bhature",
      description: "Fluffy deep-fried bread paired with spicy chickpea curry, made extra delicious with Mirai's high-quality refined oil for perfect texture.",
      image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      cookTime: "60 mins",
      serves: "4 people",
      difficulty: "Medium",
      rating: 4.6,
      ingredients: [
        "2 cups chickpeas", "2 cups flour", "1 cup yogurt",
        "4 tbsp Mirai refined oil", "Garam masala", "Fresh coriander"
      ],
      instructions: [
        "Soak chickpeas overnight and pressure cook",
        "Make soft dough with flour and yogurt",
        "Prepare spicy chole with aromatic spices",
        "Roll and deep fry bhature in Mirai oil",
        "Serve hot with pickled onions"
      ]
    },
    {
      id: 5,
      title: "Gujarati Dhokla with Green Chutney",
      description: "Steamed savory cake made from fermented rice and chickpea batter, served with tangy green chutney and tempered with Mirai oil.",
      image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      cookTime: "40 mins",
      serves: "6 people",
      difficulty: "Easy",
      rating: 4.5,
      ingredients: [
        "1 cup besan", "1/2 cup semolina", "1 tsp ginger paste",
        "3 tbsp Mirai refined oil", "Eno fruit salt", "Curry leaves"
      ],
      instructions: [
        "Mix besan with water to smooth batter",
        "Add spices and let ferment for 20 minutes",
        "Steam in greased plates until fluffy",
        "Prepare tempering with Mirai oil",
        "Garnish with coriander and serve fresh"
      ]
    },
    {
      id: 6,
      title: "Kerala Vegetable Stir Fry (Thoran)",
      description: "Traditional Kerala-style mixed vegetable stir fry with coconut and curry leaves, cooked to perfection in pure Mirai coconut oil.",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      cookTime: "25 mins",
      serves: "4 people",
      difficulty: "Easy",
      rating: 4.4,
      ingredients: [
        "Mixed vegetables", "1 cup grated coconut", "2 green chilies",
        "3 tbsp Mirai coconut oil", "Curry leaves", "Mustard seeds"
      ],
      instructions: [
        "Chop vegetables into small pieces",
        "Heat Mirai oil and add mustard seeds",
        "Add vegetables and cook until tender",
        "Mix in grated coconut and spices",
        "Garnish with curry leaves and serve"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-green-600 to-green-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={heroRef}
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Authentic Indian Recipes
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Discover traditional flavors enhanced with Mirai's premium cooking oils
            </p>
          </motion.div>
        </div>
      </section>

      {/* Recipes Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={recipesRef}
            initial={{ opacity: 0, y: 20 }}
            animate={recipesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Traditional Recipes Made Better
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Each recipe is carefully crafted to showcase the pure taste and quality of Mirai oils
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recipes.map((recipe, index) => (
              <motion.div
                key={recipe.id}
                initial={{ opacity: 0, y: 20 }}
                animate={recipesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-white rounded-full px-2 py-1 flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                    <span className="text-sm font-semibold">{recipe.rating}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{recipe.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{recipe.description}</p>
                  
                  <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {recipe.cookTime}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {recipe.serves}
                    </div>
                    <div className="flex items-center">
                      <ChefHat className="w-4 h-4 mr-1" />
                      {recipe.difficulty}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Ingredients:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {recipe.ingredients.slice(0, 3).map((ingredient, i) => (
                        <li key={i}>• {ingredient}</li>
                      ))}
                      {recipe.ingredients.length > 3 && (
                        <li className="text-orange-600">+ {recipe.ingredients.length - 3} more...</li>
                      )}
                    </ul>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={recipesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Cook with Confidence
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Every recipe tastes better with Mirai's premium quality oils. Experience the difference in every dish.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-green-600 px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Shop Mirai Oils
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Recipes;