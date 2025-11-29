import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import GiftBox from "@/components/GiftBox";
import ReasonsSection from "@/components/ReasonsSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Countdown />
      <GiftBox />
      <ReasonsSection />
      
      {/* Footer */}
      <footer className="py-12 text-center bg-gradient-to-t from-romance-blush/20 to-transparent">
        <p className="text-muted-foreground mb-2">
          Made with 💕 by Akhila for Eshaan 💌
        </p>
        <p className="text-sm text-muted-foreground">
          Happy Birthday, my everything ✨
        </p>
      </footer>
    </div>
  );
};

export default Index;
