import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Trophy, Clock, Users, Star, Sparkles, Shield, Zap } from "lucide-react";
import FeatureCard from "@/components/Shared/FeatureCard";
import TestimonialCard from "@/components/Shared/TestimonialCard";
import Court3D from "@/components/3D/Court3D";
import heroImage from "@/assets/hero-court.jpg";

const Home = () => {
  const features = [
    {
      icon: Trophy,
      title: "World-Class Facilities",
      description: "Professional-grade courts with the latest equipment and amenities for the ultimate padel experience.",
    },
    {
      icon: Clock,
      title: "Flexible Booking",
      description: "Easy online booking system with flexible time slots available 7 days a week.",
    },
    {
      icon: Users,
      title: "Vibrant Community",
      description: "Join our growing community of padel enthusiasts and participate in tournaments and social events.",
    },
    {
      icon: Sparkles,
      title: "Premium Experience",
      description: "Enjoy top-tier service with comfortable lounges, changing rooms, and pro shop.",
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Well-maintained courts with proper lighting and security for peace of mind.",
    },
    {
      icon: Zap,
      title: "Coaching Available",
      description: "Professional coaches ready to help you improve your game at any skill level.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Martinez",
      role: "Regular Player",
      content: "Best padel facility in the city! The courts are immaculate and the community is so welcoming. I've improved my game tremendously here.",
      rating: 5,
    },
    {
      name: "James Wilson",
      role: "Tournament Player",
      content: "The professional-grade courts and excellent lighting make this the perfect venue for serious training and competitive play.",
      rating: 5,
    },
    {
      name: "Emma Thompson",
      role: "Beginner",
      content: "As a complete beginner, I was nervous to start. The coaches here are fantastic and the friendly atmosphere made learning so enjoyable!",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-block mb-6"
            >
              <div className="bg-primary/20 backdrop-blur-sm border-2 border-primary text-primary px-6 py-2 rounded-full text-sm font-semibold">
                ⚡ Premium Padel Experience
              </div>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Where Passion Meets
              <br />
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Performance
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Experience the thrill of padel tennis at our state-of-the-art facilities. Book your court today!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking">
                <Button size="lg" className="gradient-accent hover-scale shadow-large text-lg px-8">
                  Book a Court
                </Button>
              </Link>
              <Link to="/courts">
                <Button size="lg" variant="outline" className="hover-scale text-lg px-8 border-2">
                  Explore Courts
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-primary rounded-full mt-2" />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose <span className="text-primary">PadelClub?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We provide everything you need for an exceptional padel experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* 3D Court Visualization */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Explore Our <span className="text-secondary">3D Courts</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Interact with our virtual court model
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Court3D />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "12+", label: "Professional Courts" },
              { number: "5000+", label: "Happy Members" },
              { number: "50+", label: "Weekly Matches" },
              { number: "15+", label: "Expert Coaches" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <h3 className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</h3>
                <p className="text-primary-foreground/80">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What Our <span className="text-accent">Members Say</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of satisfied players
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-secondary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Playing?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Book your court now and join our vibrant community of padel enthusiasts
            </p>
            <Link to="/booking">
              <Button size="lg" variant="secondary" className="hover-scale shadow-large text-lg px-8">
                Book Your Court Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
