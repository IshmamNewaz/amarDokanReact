import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroCarousel() {
  const [banners, setBanners] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);


  // Fetch banners from backend
  useEffect(() => {
    async function fetchBanners() {
      try {
        const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/banners/get`); 
        const data = await res.json();
        setBanners(data);
      } catch (err) {
        console.error("Failed to fetch banners:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchBanners();
  }, []);

  // Auto-advance carousel
  useEffect(() => {
    if (banners.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === banners.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [banners]);

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? banners.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === banners.length - 1 ? 0 : currentIndex + 1);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  if (loading) {
    return (
      <section className="w-full h-[90vh] flex items-center justify-center bg-gray-100">
        <p className="text-gray-500">Loading banners...</p>
      </section>
    );
  }

  if (banners.length === 0) {
    return (
      <section className="w-full h-[90vh] flex items-center justify-center bg-gray-100">
        <p className="text-gray-500">No banners available</p>
      </section>
    );
  }

  return (
    <section className="relative w-full 2xl:h-[90vh] 2xl:min-h-[400px] 2xl:max-h-[600px] xl:h-[80vh] xl:min-h-[400px] xl:max-h-[500px] lg:h-[90vh] lg:min-h-[300px] lg:max-h-[400px] md:h-[70vh] md:min-h-[200px] md:max-h-[300px] h-[25vh] min-h-[100px] max-h-[180px] overflow-hidden bg-gradient-to-r from-brand-accent/20 to-brand-light/20">
      {/* Banner Images */}
      {banners.map((banner, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={banner.image} 
            alt={banner.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10" />

          {/* Content Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white max-w-2xl px-4 animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                {banner.title}
              </h1>
              <p className="text-lg md:text-xl mb-8 opacity-90 drop-shadow-md">
                {banner.subtitle}
              </p>
              {banner.buttonText && <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                {banner.buttonText}
              </Button>}
              
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm border hidden border-white/20 h-12 w-12"
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm border hidden border-white/20 h-12 w-12"
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-white scale-125"
                : "bg-white/50 hover:bg-white/75"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
