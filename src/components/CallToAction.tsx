import { Button } from "@/components/ui/button";
import { ArrowRight, Download, BookOpen, Users, Brain, CheckSquare, Lightbulb } from "lucide-react";
import { useState } from "react";
import { RightsDetailModal } from "./RightsDetailModal";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { RightsQuiz } from "./RightsQuiz";
import { RightsChecklist } from "./RightsChecklist";

const CallToAction = () => {
  const { t } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [checklistOpen, setChecklistOpen] = useState(false);
  const { toast } = useToast();

  const handleExploreRights = () => {
    setModalOpen(true);
  };

  const handleDownloadApp = () => {
    toast({
      title: t('cta_mobile_app'),
      description: t('cta_mobile_app_desc'),
    });
  };

  return (
    <>
      {/* Interactive Learning Tools Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
              {t('cta_tools_title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('cta_tools_subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="interactive-card group cursor-pointer">
              <CardHeader className="items-center text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth mx-auto">
                  <Brain className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">{t('cta_quiz_title')}</CardTitle>
                <CardDescription>
                  {t('cta_quiz_desc')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary"
                  onClick={() => setQuizOpen(true)}
                >
                  {t('rights_learn_more')}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-smooth" />
                </Button>
              </CardContent>
            </Card>

            <Card className="interactive-card group cursor-pointer">
              <CardHeader className="items-center text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth mx-auto">
                  <Lightbulb className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">{t('cta_scenarios_title')}</CardTitle>
                <CardDescription>
                  {t('cta_scenarios_desc')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary"
                  onClick={() => {
                    const element = document.getElementById('interactive-demo');
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {t('rights_learn_more')}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-smooth" />
                </Button>
              </CardContent>
            </Card>

            <Card className="interactive-card group cursor-pointer">
              <CardHeader className="items-center text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth mx-auto">
                  <CheckSquare className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">{t('cta_checklist_title')}</CardTitle>
                <CardDescription>
                  {t('cta_checklist_desc')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary"
                  onClick={() => setChecklistOpen(true)}
                >
                  {t('rights_learn_more')}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-smooth" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {t('cta_ready_title')}
            </h2>
            <p className="text-xl text-white/90 mb-12 leading-relaxed">
              {t('cta_ready_subtitle')}
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Learn Your Rights</h3>
                <p className="text-white/80">
                  Comprehensive guides based on Zimbabwe's Constitution
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Interactive Tools</h3>
                <p className="text-white/80">
                  Step-by-step guidance for real-world scenarios
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Download className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Offline Access</h3>
                <p className="text-white/80">
                  Download guides for offline access anywhere
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="hero" className="group" onClick={handleExploreRights}>
                Start Exploring Rights
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-smooth" />
              </Button>
              <Button variant="floating" size="hero" onClick={handleDownloadApp}>
                Download Mobile App
                <Download className="w-5 h-5" />
              </Button>
            </div>

            <div className="mt-12 p-6 bg-white/10 rounded-2xl backdrop-blur-sm">
              <p className="text-white/90 text-lg">
                <strong>Important Disclaimer:</strong> This platform provides educational information about constitutional rights. 
                For specific legal advice, please consult with qualified legal professionals.
              </p>
            </div>
          </div>

          {/* Rights Detail Modal */}
          <RightsDetailModal 
            open={modalOpen}
            onOpenChange={setModalOpen}
          />

          {/* Quiz Dialog */}
          <Dialog open={quizOpen} onOpenChange={setQuizOpen}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl">{t('cta_quiz_title')}</DialogTitle>
              </DialogHeader>
              <RightsQuiz />
            </DialogContent>
          </Dialog>

          {/* Checklist Dialog */}
          <Dialog open={checklistOpen} onOpenChange={setChecklistOpen}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl">{t('cta_checklist_title')}</DialogTitle>
              </DialogHeader>
              <RightsChecklist />
            </DialogContent>
          </Dialog>
        </div>
      </section>
    </>
  );
};

export default CallToAction;