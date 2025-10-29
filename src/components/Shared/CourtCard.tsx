import { motion } from "framer-motion";
import { MapPin, Users, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Link } from "react-router-dom";

interface CourtCardProps {
  id: number;
  name: string;
  type: string;
  image: string;
  location: string;
  capacity: string;
  available: string;
  price: string;
}

const CourtCard = ({ name, type, image, location, capacity, available, price }: CourtCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="h-full"
    >
      <Card className="overflow-hidden h-full hover-lift group">
        <div className="relative h-64 overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold shadow-medium">
            {price}
          </div>
          <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm text-foreground px-3 py-1 rounded-full text-xs font-medium">
            {type}
          </div>
        </div>

        <CardContent className="p-6">
          <h3 className="text-2xl font-bold mb-4">{name}</h3>
          
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin size={18} className="text-primary" />
              <span className="text-sm">{location}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users size={18} className="text-primary" />
              <span className="text-sm">{capacity}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock size={18} className="text-primary" />
              <span className="text-sm">{available}</span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-6 pt-0">
          <Link to="/booking" className="w-full">
            <Button className="w-full gradient-accent hover-scale">Book Now</Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default CourtCard;
