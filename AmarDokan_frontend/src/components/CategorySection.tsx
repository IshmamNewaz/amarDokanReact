import { Leaf, Sparkles, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const categories = [
  {
    id: "fragrance",
    name: "For Her",
    description: "Elegant, romantic, and empowering fragrances for every occasion",
    icon: Sparkles,
    color: "bg-pink-50 dark:bg-pink-950/20 border-pink-200 dark:border-pink-800",
    iconColor: "text-pink-600 dark:text-pink-400"
  },
  {
    id: "wellness", 
    name: "For Him",
    description: "Refined, bold, and masculine scents tailored to leave a lasting impression",
    icon: Leaf,
    color: "bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800",
    iconColor: "text-blue-600 dark:text-blue-400"
  },
  {
    id: "unisex",
    name: "Unisex",
    description: "Modern, versatile blends designed for everyone who appreciates fine scent",
    icon: Heart,
    color: "bg-brand-accent/30 border-brand-primary/20",
    iconColor: "text-brand-primary"
  }
];

export function CategorySection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Your Signature Scent Awaits
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Whether you're seeking a timeless classic or a bold new fragrance, our curated collection of premium products helps you express yourself with elegance and confidence.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => {
            const IconComponent = category.icon;
            
            return (
              <Card 
                key={category.id}
                className={`group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${category.color}`}
              >
                <CardContent className="p-8 text-center">
                  <div className="mb-6">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-white dark:bg-gray-800 shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className={`h-8 w-8 ${category.iconColor}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {category.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors duration-300"
                  >
                    Explore Collection
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}