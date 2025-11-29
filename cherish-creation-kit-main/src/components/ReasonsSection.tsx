import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const reasons = [
  "Your smile lights up my entire world ✨",
  "YOU light up my world 😊",
  "Your kindness touches everyone around you 💝",
  "You make me feel safe and loved 🥰",
  "the way you laugh at my stupid jokes 😄",
  "The way you kiss me 🌟",
  "Your hugs feel like home 🏡",
  "You understand me like no one else does 💕",
  "Your passion for life is contagious 🔥",
  "your voiceeeeeeeee 💖",
  "Your intelligence amazes me every day 🧠",
  "You make ordinary moments extraordinary ✨",
  "Your cooking, the fact that u cookkk is soo hot ngl 🍳",
  "The way you dance 💃",
  "Your determination to reach your goals 🎯",
  "You're always there when I need you 🤗",
  "Your taste in movies and shows 🎨",
  "The adventures we share together 🗺️",
  "Your beautiful soul shines through everything you do 🌈",
  "The way you hold my hand 🤝",
  "Your thoughtfulness in small gestures 💐",
  "You challenge me to be better 📈",
  "The way you remember even the smallest thing i say 😅",
  "The late-night conversations we have 🌙",
  "Your cute face ☀️",
  "The way you listen when I talk 👂",
  "Your surprises 🎁",
  "You believe in me even when I don't 💪",
  "Your taste in music 🎵",
  "The way you make every day feel special 🎊",
  "The voice notes that u send 💯",
  "You're my best friend and my love 👫",
  "The inside jokes only we understand 🤭",
  "Your loyalty and commitment 💍",
  "the way your eyes crinkle when ou smile 🕊️",
  "Your quirky habits that I adore 😍",
  "You inspire me to be my best self 🌟",
  "The comfort of your presence 🛋️",
  "the way you taalk about your loved ones is soo admirable 🌞",
  "The future we're building together 🏗️",
  "The way you accept my flaws and call them beautiful ❤️",
  "The way you make me feel beautiful 👸",
  "Your dedication to us 💑",
  "You're simply irreplaceable 🌹",
  "The memories we've created together 📸",
  "Your warmth on cold days 🔥",
  "The way you surprise me with little things 🎈",
  "Your endless love and affection 💗",
  "You complete me in every way 🧩",
  "Aaaaaaaanndddd these are not it, the reasons are infinite 💖",
];

const ReasonsSection = () => {
  const [revealedCount, setRevealedCount] = useState(0);
  const [confetti, setConfetti] = useState<number[]>([]);

  const revealNext = () => {
    const newCount = Math.min(revealedCount + 1, reasons.length);
    setRevealedCount(newCount);
    
    // Trigger confetti animation
    const confettiArray = Array.from({ length: 20 }, (_, i) => i);
    setConfetti(confettiArray);
    setTimeout(() => setConfetti([]), 2000);
  };

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="text-romance-gold" size={32} />
            <Heart className="text-romance-pink animate-heart-beat" size={40} fill="currentColor" />
            <Sparkles className="text-romance-gold" size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            50 Reasons I Love You ❤️
          </h2>
          <p className="text-muted-foreground text-lg">
            Each tap reveals another reason you make my world brighter.
          </p>
        </div>

        {/* Confetti effect */}
        {confetti.map((i) => (
          <Heart
            key={i}
            className="absolute text-romance-pink animate-sparkle pointer-events-none"
            size={20}
            fill="currentColor"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 0.5}s`,
            }}
          />
        ))}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reasons.slice(0, revealedCount).map((reason, index) => (
            <Card
              key={index}
              className="card-romantic p-6 hover:scale-105 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${(index % 5) * 0.1}s` }}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-romance-pink to-romance-gold flex items-center justify-center text-white font-bold">
                  {index + 1}
                </div>
                <p className="text-foreground leading-relaxed pt-1">
                  {reason}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {revealedCount < reasons.length && (
          <div className="text-center">
            <Button
              onClick={revealNext}
              size="lg"
              className="bg-gradient-to-r from-romance-pink to-romance-gold hover:scale-105 transition-all text-white shadow-[0_0_30px_rgba(255,181,197,0.5)] rounded-full w-20 h-20 p-0"
            >
              <Heart size={40} fill="currentColor" />
            </Button>
            <p className="text-muted-foreground mt-4">
              {revealedCount}/{reasons.length} revealed
            </p>
          </div>
        )}

        {revealedCount === reasons.length && (
          <div className="text-center mt-12 animate-fade-in-up">
            <div className="inline-block card-romantic p-8 max-w-2xl">
              <Heart className="text-romance-pink mx-auto mb-4 animate-heart-beat" size={60} fill="currentColor" />
              <h3 className="text-3xl font-bold mb-4 text-gradient-romantic">
                You are my everything 💕
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Happy Birthday!
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ReasonsSection;
