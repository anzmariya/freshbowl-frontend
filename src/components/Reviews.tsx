import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface Review {
  id: string;
  name: string;
  rating: number;
  review: string;
  avatar: string;
  location: string;
}

const Reviews = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const reviews: Review[] = [
    {
      id: '1',
      name: 'Sarah Ahmed',
      rating: 5,
      review: 'Amazing fresh salads! The Mediterranean bowl is my absolute favorite. Fast delivery and the quality is always consistent. Highly recommend to anyone looking for healthy options in Dubai.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b714?w=150&h=150&fit=crop&crop=face',
      location: 'Dubai Marina'
    },
    {
      id: '2',
      name: 'Ahmed Al-Rashid',
      rating: 5,
      review: 'Perfect for my lunch breaks! The protein bowls are incredible and keep me energized all day. The app is easy to use and delivery is super quick. Fresh Bowl has become my go-to.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      location: 'Business Bay'
    },
    {
      id: '3',
      name: 'Emma Thompson',
      rating: 5,
      review: 'As a fitness enthusiast, I love that I can customize my bowls exactly how I want them. The ingredients are always fresh and the portions are generous. Five stars!',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      location: 'JBR'
    },
    {
      id: '4',
      name: 'Omar Hassan',
      rating: 5,
      review: 'The vegan options are fantastic! I was impressed by the variety and creativity. The Thai Coconut Bowl is a masterpiece. Great service and packaging too.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      location: 'Downtown Dubai'
    },
    {
      id: '5',
      name: 'Lisa Chen',
      rating: 5,
      review: 'Fresh Bowl saved my meal prep routine! The quality is restaurant-level but delivered to my office. The Green Goddess salad is addictive. Will definitely keep ordering.',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      location: 'DIFC'
    },
    {
      id: '6',
      name: 'Khalid Al-Mansoori',
      rating: 5,
      review: 'Exceptional service and food quality. The Caesar Supreme is better than most restaurants. Love that they use eco-friendly packaging. Highly recommended!',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      location: 'Palm Jumeirah'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-5 w-5 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="reviews" className="py-20 bg-gradient-to-br from-natural-beige to-warm-white">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            What Our <span className="text-primary">Customers</span> Say
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8 rounded-full"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Fresh Bowl for their daily healthy meals.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
        >
          {[
            { number: '10,000+', label: 'Happy Customers' },
            { number: '4.9/5', label: 'Average Rating' },
            { number: '50,000+', label: 'Orders Delivered' },
            { number: '25+', label: 'Delivery Areas' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {stat.number}
              </div>
              <div className="text-muted-foreground font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Reviews Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
            >
              <Card className="h-full bg-card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-12 h-12 rounded-full mr-4 object-cover"
                    />
                    <div className="flex-grow">
                      <h4 className="font-semibold text-foreground">{review.name}</h4>
                      <p className="text-sm text-muted-foreground">{review.location}</p>
                    </div>
                    <Quote className="h-6 w-6 text-primary/30" />
                  </div>
                  
                  <div className="flex mb-4">
                    {renderStars(review.rating)}
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    "{review.review}"
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center mt-16"
        >
          <div className="bg-primary/10 rounded-3xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Ready to Join Our Happy Customers?
            </h3>
            <p className="text-muted-foreground mb-6">
              Experience the Fresh Bowl difference today. Order now and taste why Dubai loves us!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Order Your First Bowl
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;