import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  ChevronRight, 
  Shield, 
  AlertCircle, 
  CheckCircle, 
  Phone,
  FileText,
  Clock
} from "lucide-react";
import { RightsDetailModal } from "./RightsDetailModal";
import { useLanguage } from "@/contexts/LanguageContext";

interface Step {
  id: string;
  question: string;
  description?: string;
  options: {
    id: string;
    text: string;
    leads_to?: string;
    advice?: string;
    isGood?: boolean;
  }[];
  advice?: string;
  isEnd?: boolean;
}

const policeInteractionGuide: Step[] = [
  {
    id: "start",
    question: "Police Interaction: What's Your Situation?",
    description: "This interactive guide will help you understand your rights during police interactions based on Zimbabwe's Constitution.",
    options: [
      { id: "stopped", text: "I was stopped for questioning", leads_to: "questioning" },
      { id: "arrested", text: "I'm being arrested", leads_to: "arrest" },
      { id: "search", text: "Police want to search me/my property", leads_to: "search_rights" }
    ]
  },
  {
    id: "questioning",
    question: "Police Questioning: Know Your Rights",
    description: "Section 50 of the Constitution protects your rights during questioning.",
    options: [
      { 
        id: "answer", 
        text: "Answer all questions immediately", 
        leads_to: "advice_questioning",
        isGood: false,
        advice: "You have the right to remain silent. You're not required to answer questions without a lawyer present."
      },
      { 
        id: "silent", 
        text: "Exercise right to remain silent", 
        leads_to: "advice_questioning",
        isGood: true,
        advice: "Correct! You have the constitutional right to remain silent during questioning."
      },
      { 
        id: "lawyer", 
        text: "Ask for a legal representative", 
        leads_to: "advice_questioning",
        isGood: true,
        advice: "Excellent! Section 50(1)(b) guarantees your right to consult with a legal practitioner."
      }
    ]
  },
  {
    id: "arrest",
    question: "During Arrest: Your Constitutional Rights",
    description: "Section 50 of Zimbabwe's Constitution protects arrested persons.",
    options: [
      { 
        id: "resist", 
        text: "Resist or argue with officers", 
        leads_to: "advice_arrest",
        isGood: false,
        advice: "Don't resist. Comply with the arrest but assert your rights calmly."
      },
      { 
        id: "comply", 
        text: "Comply but ask why you're being arrested", 
        leads_to: "advice_arrest",
        isGood: true,
        advice: "Right! Section 50(1)(a) requires police to inform you of the reason for arrest."
      },
      { 
        id: "contact", 
        text: "Ask to contact family/lawyer", 
        leads_to: "advice_arrest",
        isGood: true,
        advice: "Correct! You have the right to contact family and a lawyer at state expense."
      }
    ]
  },
  {
    id: "search_rights",
    question: "Search Rights: Property Protection",
    description: "Section 57 protects your privacy rights and property.",
    options: [
      { 
        id: "consent", 
        text: "Give consent without asking questions", 
        leads_to: "advice_search",
        isGood: false,
        advice: "You can ask to see a search warrant. Consent should be informed."
      },
      { 
        id: "warrant", 
        text: "Ask to see a search warrant", 
        leads_to: "advice_search",
        isGood: true,
        advice: "Good! Police generally need a warrant to search your property (Section 57)."
      },
      { 
        id: "refuse", 
        text: "Politely refuse and ask for warrant", 
        leads_to: "advice_search",
        isGood: true,
        advice: "Excellent! You have the right to refuse searches without proper authorization."
      }
    ]
  },
  {
    id: "advice_questioning",
    question: "Key Rights During Police Questioning",
    isEnd: true,
    advice: "Remember these constitutional rights",
    options: [
      { id: "silent", text: "Right to remain silent (Section 50)", isGood: true },
      { id: "lawyer", text: "Right to legal representation", isGood: true },
      { id: "inform", text: "Right to be informed of charges", isGood: true }
    ]
  },
  {
    id: "advice_arrest",
    question: "Key Rights During Arrest",
    isEnd: true,
    advice: "Your constitutional protections include",
    options: [
      { id: "reason", text: "Must be told reason for arrest", isGood: true },
      { id: "contact", text: "Contact family/lawyer at state expense", isGood: true },
      { id: "court", text: "Brought to court within 48 hours", isGood: true }
    ]
  },
  {
    id: "advice_search",
    question: "Your Search and Privacy Rights",
    isEnd: true,
    advice: "Section 57 of the Constitution protects",
    options: [
      { id: "warrant", text: "Warrant generally required for searches", isGood: true },
      { id: "privacy", text: "Right to privacy of property", isGood: true },
      { id: "seizure", text: "Protection from unlawful seizure", isGood: true }
    ]
  }
];

const InteractiveDemo = () => {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState<Step>(policeInteractionGuide[0]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalCategoryId, setModalCategoryId] = useState<string | undefined>(undefined);
  const [modalRightId, setModalRightId] = useState<string | undefined>(undefined);

  const handleOptionSelect = (option: any) => {
    setSelectedOption(option.id);
    
    if (option.leads_to) {
      setTimeout(() => {
        const nextStep = policeInteractionGuide.find(step => step.id === option.leads_to);
        if (nextStep) {
          setCurrentStep(nextStep);
          setSelectedOption(null);
        }
      }, 3000); // Increased from 1000ms to 3000ms (3 seconds)
    }
  };

  const resetDemo = () => {
    setCurrentStep(policeInteractionGuide[0]);
    setSelectedOption(null);
  };

  const handleViewFullGuide = () => {
    setModalCategoryId('emergency-rights');
    setModalRightId(undefined);
    setModalOpen(true);
  };

  const handleEndOptionClick = () => {
    // Open detailed right based on the current end step
    if (currentStep.id === 'advice_questioning' || currentStep.id === 'advice_arrest') {
      setModalRightId('arrest-detention-rights');
      setModalCategoryId(undefined);
      setModalOpen(true);
      return;
    }
    if (currentStep.id === 'advice_search') {
      setModalRightId('right-privacy');
      setModalCategoryId(undefined);
      setModalOpen(true);
      return;
    }
    // Default to emergency-rights category
    setModalCategoryId('emergency-rights');
    setModalRightId(undefined);
    setModalOpen(true);
  };

  return (
    <section id="interactive-demo" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            {t('demo_title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('demo_subtitle')}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 card-shadow relative overflow-hidden">
            {/* Background Icon */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5">
              <Shield className="w-96 h-96 text-primary" />
            </div>
            
            <div className="flex items-center gap-4 mb-8 relative z-10">
              <div>
                <h3 className="text-2xl font-bold">{t('demo_police_title')}</h3>
                <p className="text-muted-foreground">{t('demo_police_subtitle')}</p>
              </div>
            </div>

            <div className="mb-8 relative z-10">
              <h4 className="text-xl font-semibold mb-4">{currentStep.question}</h4>
              {currentStep.description && (
                <p className="text-muted-foreground mb-6">{currentStep.description}</p>
              )}
            </div>

            <div className="space-y-4 mb-8 relative z-10">
              {currentStep.options.map((option) => (
                <Button
                  key={option.id}
                  variant={
                    selectedOption === option.id 
                      ? option.isGood ? "default" : "destructive"
                      : currentStep.isEnd 
                        ? "outline" 
                        : "outline"
                  }
                  className={`w-full justify-between p-6 h-auto text-left ${
                    currentStep.isEnd ? 'hover:bg-primary/10' : 'hover:bg-primary hover:text-white'
                  }`}
                  onClick={() => currentStep.isEnd ? handleEndOptionClick() : handleOptionSelect(option)}
                  disabled={selectedOption !== null}
                >
                  <span className="text-base">{option.text}</span>
                  {!currentStep.isEnd && (
                    selectedOption === option.id ? (
                      option.isGood ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-red-500" />
                      )
                    ) : (
                      <ChevronRight className="w-5 h-5" />
                    )
                  )}
                  {currentStep.isEnd && (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                </Button>
              ))}
            </div>

            {selectedOption && (
              <div className="bg-muted/50 rounded-xl p-6 mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mt-1">
                    <FileText className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h5 className="font-semibold mb-2">{t('demo_constitutional_guidance')}</h5>
                    <p className="text-muted-foreground">
                      {currentStep.options.find(opt => opt.id === selectedOption)?.advice}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {currentStep.isEnd && (
              <div className="text-center space-y-4">
                <div className="bg-primary/10 rounded-xl p-6">
                  <h5 className="font-semibold text-primary mb-2">{currentStep.advice}</h5>
                  <p className="text-sm text-muted-foreground">
                    {t('demo_guaranteed_rights')}
                  </p>
                </div>
                <div className="flex gap-4 justify-center">
                  <Button variant="outline" onClick={resetDemo}>
                    {t('demo_reset')}
                  </Button>
                  <Button variant="default" onClick={handleViewFullGuide}>
                    {t('demo_view_guide')}
                  </Button>
                </div>
              </div>
            )}

            {!currentStep.isEnd && !selectedOption && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                {t('demo_select_option')}
              </div>
            )}
          </Card>

          {/* Rights Detail Modal */}
          <RightsDetailModal 
            open={modalOpen}
            onOpenChange={setModalOpen}
            categoryId={modalCategoryId}
            rightId={modalRightId}
          />
        </div>
      </div>
    </section>
  );
};

export default InteractiveDemo;