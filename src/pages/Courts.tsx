import { motion } from "framer-motion";
import CourtCard from "@/components/Shared/CourtCard";
import courtIndoor from "@/assets/court-indoor.jpg";
import courtOutdoor from "@/assets/court-outdoor.jpg";
import courtVip from "@/assets/court-vip.jpg";

const Courts = () => {
  const courts = [
    {
      id: 1,
      name: "Indoor Court Alpha",
      type: "Indoor",
      image: courtIndoor,
      location: "Main Building - Level 1",
      capacity: "4 Players",
      available: "6 AM - 11 PM",
      price: "$40/hour",
    },
    {
      id: 2,
      name: "Indoor Court Beta",
      type: "Indoor",
      image: courtIndoor,
      location: "Main Building - Level 1",
      capacity: "4 Players",
      available: "6 AM - 11 PM",
      price: "$40/hour",
    },
    {
      id: 3,
      name: "Indoor Court Gamma",
      type: "Indoor",
      image: courtIndoor,
      location: "Main Building - Level 2",
      capacity: "4 Players",
      available: "6 AM - 11 PM",
      price: "$40/hour",
    },
    {
      id: 4,
      name: "Outdoor Court 1",
      type: "Outdoor",
      image: courtOutdoor,
      location: "Outdoor Complex",
      capacity: "4 Players",
      available: "7 AM - 10 PM",
      price: "$35/hour",
    },
    {
      id: 5,
      name: "Outdoor Court 2",
      type: "Outdoor",
      image: courtOutdoor,
      location: "Outdoor Complex",
      capacity: "4 Players",
      available: "7 AM - 10 PM",
      price: "$35/hour",
    },
    {
      id: 6,
      name: "Outdoor Court 3",
      type: "Outdoor",
      image: courtOutdoor,
      location: "Outdoor Complex",
      capacity: "4 Players",
      available: "7 AM - 10 PM",
      price: "$35/hour",
    },
    {
      id: 7,
      name: "VIP Court Premier",
      type: "VIP",
      image: courtVip,
      location: "Premium Wing",
      capacity: "4 Players + Seating",
      available: "24/7",
      price: "$60/hour",
    },
    {
      id: 8,
      name: "VIP Court Elite",
      type: "VIP",
      image: courtVip,
      location: "Premium Wing",
      capacity: "4 Players + Seating",
      available: "24/7",
      price: "$60/hour",
    },
    {
      id: 9,
      name: "VIP Court Royal",
      type: "VIP",
      image: courtVip,
      location: "Premium Wing",
      capacity: "4 Players + Luxury Lounge",
      available: "24/7",
      price: "$75/hour",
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
              Our <span className="text-primary">Courts</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Choose from our selection of world-class indoor, outdoor, and VIP courts, each designed to provide the ultimate padel experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Courts Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courts.map((court) => (
              <CourtCard key={court.id} {...court} />
            ))}
          </div>
        </div>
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
            <h2 className="text-4xl font-bold mb-4">
              Court <span className="text-secondary">Features</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Premium Surface",
                description: "Professional-grade artificial turf with optimal ball bounce and player comfort",
              },
              {
                title: "LED Lighting",
                description: "State-of-the-art LED lighting systems for perfect visibility during evening play",
              },
              {
                title: "Climate Control",
                description: "Indoor courts feature advanced climate control for year-round comfort",
              },
              {
                title: "Glass Walls",
                description: "High-quality tempered glass walls meeting international standards",
              },
              {
                title: "Sound System",
                description: "Premium audio systems for music and announcements",
              },
              {
                title: "Seating Areas",
                description: "Comfortable spectator seating with excellent court views",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-card rounded-xl shadow-soft hover-lift"
              >
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courts;
