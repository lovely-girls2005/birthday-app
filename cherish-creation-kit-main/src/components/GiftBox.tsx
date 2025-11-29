import { useState } from "react";
import { Gift, Heart, Music, Image as ImageIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const GiftBox = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-background to-romance-warm/20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Your Special Gift 🎁
        </h2>
        <p className="text-muted-foreground mb-12 text-lg">
          Click the gift to reveal your surprise
        </p>

        <div className="relative flex justify-center items-center min-h-[400px]">
          {!isOpen ? (
            <Button
              onClick={() => setIsOpen(true)}
              className="group relative w-64 h-64 bg-gradient-to-br from-romance-pink to-romance-gold hover:scale-110 transition-all duration-500 rounded-3xl shadow-[0_0_60px_rgba(255,181,197,0.4)]"
              size="lg"
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Gift size={80} className="text-white mb-4 group-hover:animate-bounce" />
                <span className="text-white text-xl font-semibold">Open Me!</span>
              </div>
              {/* Bow decoration */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-20 h-20">
                <div className="w-full h-full bg-romance-gold rounded-full opacity-80" />
              </div>
            </Button>
          ) : (
            <div className="w-full animate-fade-in-up">
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="card-romantic p-8 hover:scale-105 transition-transform">
                  <Heart className="text-romance-pink mx-auto mb-4" size={48} fill="currentColor" />
                  <h3 className="text-2xl font-bold mb-4">Love Letter</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    My dearest love, from the moment we met, you've filled my life with joy, 
                    laughter, and endless happiness. Every day with you is a gift, and I cherish 
                    every moment we share together. Advance Happy Birthday babyy! 💕
                  </p>
                </Card>

                <Card className="card-romantic p-8 hover:scale-105 transition-transform">
                  <ImageIcon className="text-romance-gold mx-auto mb-4" size={48} />
                  <h3 className="text-2xl font-bold mb-4">Picssss</h3>
                  <p className="text-muted-foreground mb-4">
                    These are the ones i have rn...lookkk ive included lil eshu too 
                  </p>
                  <div className="grid grid-cols-2 gap-2">
  <img
    src="/images/photo1.jpg"
    alt="Memory 1"
    className="aspect-square rounded-lg object-cover hover:scale-105 transition-transform"
  />
  <img
    src="/images/photo2.jpg"
    alt="Memory 2"
    className="aspect-square rounded-lg object-cover hover:scale-105 transition-transform"
  />
  <img
    src="/images/photo3.jpg"
    alt="Memory 3"
    className="aspect-square rounded-lg object-cover hover:scale-105 transition-transform"
  />
  <img
    src="/images/photo4.jpg"
    alt="Memory 4"
    className="aspect-square rounded-lg object-cover hover:scale-105 transition-transform"
  />
</div>

                </Card>

                <Card className="card-romantic p-8 hover:scale-105 transition-transform text-center">
  <Music className="text-romance-pink mx-auto mb-4" size={48} />
  <h3 className="text-2xl font-bold mb-4">Fav Song</h3>
  <p className="text-muted-foreground mb-6">
    Our song babyyy I just wanted to include it 💖
  </p>

  <button
    onClick={() => {
      const audio = document.getElementById("favSong") as HTMLAudioElement;
      if (audio.paused) {
        audio.play();
        (document.getElementById("playIcon") as HTMLElement).textContent = "⏸️ Pause Song";
      } else {
        audio.pause();
        (document.getElementById("playIcon") as HTMLElement).textContent = "▶️ Play Song";
      }
    }}
    className="w-full bg-romance-pink hover:bg-romance-pink/90 text-white py-3 rounded-2xl font-semibold transition-all duration-300 shadow-md hover:shadow-lg"
  >
    <span id="playIcon">▶️ Play Song</span>
  </button>

  <audio id="favSong" src="/music/oursong.mp3"></audio>
</Card>

              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default GiftBox;
