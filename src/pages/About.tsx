import { motion } from "framer-motion";
import { Target, Heart, Award, Users } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for excellence in every aspect of our facility and service.",
    },
    {
      icon: Heart,
      title: "Community",
      description: "Building a welcoming and inclusive padel community for everyone.",
    },
    {
      icon: Award,
      title: "Quality",
      description: "Maintaining the highest standards in courts, equipment, and coaching.",
    },
    {
      icon: Users,
      title: "Accessibility",
      description: "Making padel accessible to players of all skill levels and backgrounds.",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="text-primary">PadelClub</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We're more than just a padel facility. We're a community dedicated to bringing people together through the love of this dynamic sport.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2018, PadelClub began with a simple vision: to create the premier destination for padel tennis in the region. What started with just 4 courts has grown into a thriving facility with 12 world-class courts.
                </p>
                <p>
                  Our founders, passionate padel players themselves, recognized the need for a facility that combined professional-grade infrastructure with a welcoming, community-focused atmosphere. Today, we're proud to serve over 5,000 active members and host numerous tournaments throughout the year.
                </p>
                <p>
                  We've invested in the latest court technology, partnered with leading equipment manufacturers, and assembled a team of experienced coaches to ensure every player, from beginner to advanced, can enjoy and improve their game.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-large"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-primary">
                  <Award size={120} className="mx-auto mb-4 opacity-50" />
                  <p className="text-2xl font-bold">5+ Years of Excellence</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-secondary">Values</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 bg-card rounded-2xl shadow-soft hover-lift"
              >
                <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                  <value.icon size={48} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl font-bold mb-6">
              Our <span className="text-accent">Mission</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              To provide world-class padel facilities and foster a vibrant community where players of all levels can enjoy, learn, and excel at the sport they love. We're committed to growing the padel community while maintaining the highest standards of quality and service.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {[
                { number: "12+", label: "Courts" },
                { number: "5000+", label: "Members" },
                { number: "15+", label: "Coaches" },
              ].map((stat, index) => (
                <div key={index} className="p-6 bg-primary/5 rounded-xl">
                  <h3 className="text-4xl font-bold text-primary mb-2">{stat.number}</h3>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
