import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Leaf } from 'lucide-react';

const Menu = () => {
  const menuItems = [
    {
      id: 1,
      name: 'Classic Creamy Potato Salad',
      description: 'Tender potatoes with mayonnaise dressing, hard-boiled eggs, celery, and onions. Garnished with paprika and fresh parsley.',
      ingredients: ['Potatoes', 'Mayonnaise', 'Hard-boiled Eggs', 'Celery', 'Onions'],
      image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop',
      category: 'Classic'
    },
    {
      id: 2,
      name: 'Broccoli Salad',
      description: 'Fresh broccoli florets tossed with olive oil dressing, red onions, dried cranberries, and smoky roasted almonds with pepitas.',
      ingredients: ['Broccoli', 'Almonds', 'Cranberries', 'Pepitas', 'Apple Cider Vinegar'],
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
      category: 'Vegetarian'
    },
    {
      id: 3,
      name: 'Tabbouleh',
      description: 'A refreshing Middle Eastern salad featuring fresh parsley, tomatoes, onions, and bulgur wheat. Dressed with lemon juice and olive oil.',
      ingredients: ['Parsley', 'Tomatoes', 'Onions', 'Lemon Juice', 'Olive Oil'],
      image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop',
      category: 'Vegan'
    },
    {
      id: 4,
      name: 'Asian Coleslaw',
      description: 'Crunchy cabbage and vegetables with a zesty Asian-inspired dressing featuring sesame oil, soy sauce, ginger, and garlic.',
      ingredients: ['Cabbage', 'Sesame Oil', 'Soy Sauce', 'Ginger', 'Garlic', 'Rice Wine Vinegar'],
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
      category: 'Vegan'
    },
    {
      id: 5,
      name: 'Chickpea Salad',
      description: 'Protein-rich chickpeas with fresh tomatoes, cucumber, red onions, parsley, mint, and a lemony vinaigrette.',
      ingredients: ['Chickpeas', 'Tomatoes', 'Cucumber', 'Red Onions', 'Parsley', 'Mint'],
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
      category: 'Vegan'
    },
    {
      id: 6,
      name: 'Grilled Chicken Pineapple Salad',
      description: 'Tender grilled chicken breast over mixed greens with fresh pineapple chunks, cucumber, red onion, and cilantro. Topped with tropical dressing.',
      ingredients: ['Chicken Breast', 'Lettuce', 'Pineapple', 'Cucumber', 'Cilantro'],
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
      category: 'Protein'
    },
    {
      id: 7,
      name: 'Shredded Carrot & Corn Salad',
      description: 'Light and refreshing salad with crispy shredded carrots, sweet corn, and red onions dressed with Dijon mustard vinaigrette.',
      ingredients: ['Carrots', 'Corn', 'Red Onion', 'Dijon Mustard', 'Lemon Juice'],
      image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop',
      category: 'Vegetarian'
    },
    {
      id: 8,
      name: 'Green Salad',
      description: 'Classic mixed greens with crisp cucumber slices and cherry tomatoes. Served with your choice of vinaigrette or lemon dressing.',
      ingredients: ['Mixed Greens', 'Cucumber', 'Cherry Tomatoes', 'Vinaigrette'],
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop',
      category: 'Vegan'
    }
  ];

  const categories = ['All', 'Classic', 'Vegan', 'Vegetarian', 'Protein'];
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <section id="menu" className="py-20 bg-gradient-to-b from-background to-secondary/5">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wide">Our Menu</span>
            <Leaf className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Fresh Salad Collections</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully crafted salads, made with the freshest ingredients and traditional recipes.
            Each salad is prepared to order for maximum freshness and flavor.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setSelectedCategory(category)}
              variant={selectedCategory === category ? 'default' : 'outline'}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-3 right-3">
                  <span className="inline-block bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                  {item.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {item.description}
                </p>

                {/* Ingredients Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.ingredients.slice(0, 3).map((ingredient) => (
                    <span
                      key={ingredient}
                      className="inline-block text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
                    >
                      {ingredient}
                    </span>
                  ))}
                  {item.ingredients.length > 3 && (
                    <span className="text-xs text-muted-foreground">
                      +{item.ingredients.length - 3} more
                    </span>
                  )}
                </div>

                {/* View Details Button */}
                <Button
                  variant="outline"
                  className="w-full rounded-lg"
                  onClick={() => {
                    // Could open a modal with full recipe details
                    alert(`${item.name}\n\nAll Ingredients:\n${item.ingredients.join(', ')}`);
                  }}
                >
                  View Recipe
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 bg-primary/5 border border-primary/20 rounded-lg p-6 text-center"
        >
          <p className="text-muted-foreground mb-2">
            All salads are customizable. Have dietary preferences or allergies?
          </p>
          <p className="text-foreground font-semibold">
            Contact us for special requests and modifications.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

import React from 'react';

export default Menu;
