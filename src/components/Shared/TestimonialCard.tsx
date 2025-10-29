import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  rating: number;
}

const TestimonialCard = ({ name, role, content, rating }: TestimonialCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card className="hover-lift h-full">
        <CardContent className="p-6">
          <div className="mb-4">
            <Quote className="text-primary opacity-50" size={32} />
          </div>
          
          <p className="text-muted-foreground mb-6 italic">"{content}"</p>
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold text-lg">
              {name.charAt(0)}
            </div>
            <div>
              <h4 className="font-semibold">{name}</h4>
              <p className="text-sm text-muted-foreground">{role}</p>
            </div>
          </div>

          <div className="flex gap-1 mt-4">
            {[...Array(rating)].map((_, i) => (
              <Star key={i} size={16} className="fill-accent text-accent" />
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default TestimonialCard;
