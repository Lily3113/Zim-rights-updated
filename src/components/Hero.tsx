import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import { useLanguage } from "@/contexts/LanguageContext";
import ChatbotModal from "@/components/ChatbotModal";

const Hero = () => {
  const { t } = useLanguage();
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Zimbabweans learning about their rights"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            {t('hero_title')}
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
            {t('hero_subtitle')}
          </p>

          {/* Features List */}
          <div className="flex flex-wrap gap-4 mb-10 justify-center">
            <div className="flex items-center gap-2 text-white/90">
              <span className="text-sm font-medium">✓ {t('hero_feature_1')}</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <span className="text-sm font-medium">✓ {t('hero_feature_2')}</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <span className="text-sm font-medium">✓ {t('hero_feature_3')}</span>
            </div>
          </div>

          <Button 
            variant="hero" 
            size="lg" 
            className="group mx-auto" 
            onClick={() => setIsChatOpen(true)}
          >
            <MessageSquare className="w-5 h-5" />
            {t('hero_chat_button')}
          </Button>
        </div>
      </div>

      <ChatbotModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </section>
  );
};

export default Hero;