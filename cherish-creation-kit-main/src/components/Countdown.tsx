import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Calendar, Heart } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const Countdown = () => {
  // Set birthday date - you can customize this
  const birthdayDate = new Date("2025-12-01T00:00:00"); // Change to actual birthday
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  function calculateTimeLeft(): TimeLeft {
    const difference = +birthdayDate - +new Date();
    
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const isBirthday = timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0;

  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 mb-6">
          <Calendar className="text-romance-pink" size={32} />
          <Heart className="text-romance-gold" size={24} fill="currentColor" />
        </div>

        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          {isBirthday ? "It's Your Special Day! 🎉" : "Counting Down..."}
        </h2>
        
        <p className="text-muted-foreground mb-12 text-lg">
          {isBirthday ? "Happy Birthday, my love! 💕" : "Until your special day arrives"}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <Card key={unit} className="card-romantic p-6 md:p-8 hover:scale-105 transition-transform">
              <div className="text-5xl md:text-6xl font-bold text-gradient-romantic mb-2">
                {String(value).padStart(2, "0")}
              </div>
              <div className="text-sm md:text-base text-muted-foreground uppercase tracking-wider">
                {unit}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Countdown;
