import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Leaf, Heart, Clock } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      icon: <Leaf className="h-8 w-8" />,
      title: 'Fresh Ingredients',
      description: 'Sourced daily from local farms to ensure maximum freshness and flavor'
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Made with Love',
      description: 'Every bowl is crafted with care by our passionate culinary team'
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: 'Quick Delivery',
      description: 'Fresh meals delivered to your door in 30 minutes or less'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-natural-beige to-warm-white">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About <span className="text-primary">Fresh Bowl</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8 rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Story Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-semibold text-foreground">
              Our Mission
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At Fresh Bowl, we believe that healthy eating shouldn't be a compromise. Founded in the heart of Dubai, we're passionate about creating delicious, nutritious meals that fuel your body and delight your taste buds.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our journey began with a simple idea: to make fresh, healthy food accessible to everyone in Dubai. From our signature protein bowls to our vibrant vegan options, every dish is crafted with the finest locally-sourced ingredients.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether you're a busy professional, fitness enthusiast, or someone who simply loves great food, Fresh Bowl is here to nourish your lifestyle with convenience and flavor.
            </p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="flex items-start space-x-4 p-6 bg-card rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;