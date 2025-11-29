import { Heart } from "lucide-react";
import { useEffect, useState } from "react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-romance-blush/30 via-background to-background">
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-romance-pink/20 animate-float"
            size={Math.random() * 30 + 20}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 4 + 4}s`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div
        className={`relative z-10 text-center px-6 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="inline-flex items-center gap-3 mb-6">
          <Heart className="text-romance-pink animate-heart-beat" size={48} fill="currentColor" />
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold mb-6 text-gradient-romantic">
          Happy Birthday
        </h1>
        
        <p className="text-3xl md:text-5xl font-serif mb-4 text-foreground">
          Babyyy 💕
        </p>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          made this thinking of you and hope u like it...i love u sm
          <br />
          AAAAANDD YOU'RE GONNA BE 19 NOW!! WOWW
        </p>

        <div className="mt-12 flex gap-4 justify-center items-center">
          <Heart className="text-romance-gold animate-sparkle" size={20} fill="currentColor" />
          <Heart className="text-romance-pink animate-sparkle" size={24} fill="currentColor" style={{ animationDelay: "0.3s" }} />
          <Heart className="text-romance-gold animate-sparkle" size={20} fill="currentColor" style={{ animationDelay: "0.6s" }} />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-romance-pink/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-romance-pink rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
