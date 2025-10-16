import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useLanguage } from "@/contexts/LanguageContext";

const guides = [
  {
    id: 1,
    title: "What to Do If Arrested",
    icon: "⚖️",
    steps: [
      "Remain calm and polite - do not resist arrest",
      "Ask the officer why you are being arrested and their name/badge number",
      "You have the right to remain silent - use it wisely",
      "Request to contact a lawyer or family member immediately",
      "Do not sign any documents without legal advice",
      "Request medical attention if injured",
      "Note the time, location, and names of witnesses if possible"
    ]
  },
  {
    id: 2,
    title: "How to Report Abuse or Violence",
    icon: "🛡️",
    steps: [
      "Ensure your immediate safety - move to a safe location",
      "Call emergency services (995) if in immediate danger",
      "Document the incident (photos, written account, medical records)",
      "Contact Musasa Project (+263 4 252105) for GBV support",
      "File a police report at the nearest station",
      "Seek medical attention and keep all medical reports",
      "Contact legal aid organizations for support (see Legal Aid Directory)"
    ]
  },
  {
    id: 3,
    title: "Accessing Legal Aid",
    icon: "⚖️",
    steps: [
      "Identify your legal issue and gather relevant documents",
      "Contact organizations in our Legal Aid Directory",
      "Explain your situation clearly and honestly",
      "Provide all requested documentation",
      "Attend scheduled appointments and follow advice",
      "Keep records of all communications",
      "Ask about fees upfront - many services are free"
    ]
  },
  {
    id: 4,
    title: "Freedom of Expression Rights",
    icon: "📢",
    steps: [
      "Know your rights: Constitution protects freedom of expression",
      "Express opinions peacefully without violence or hate speech",
      "Document any interference with your rights",
      "Contact Zimbabwe Lawyers for Human Rights if rights violated",
      "Use social media responsibly and lawfully",
      "Peaceful assembly requires notification, not permission",
      "Keep copies of permits for public gatherings"
    ]
  },
  {
    id: 5,
    title: "Employment Rights Protection",
    icon: "💼",
    steps: [
      "Keep copies of your employment contract and payslips",
      "Know your rights under the Labour Act",
      "Report unfair dismissal to Labour Court within 30 days",
      "Document workplace violations (harassment, discrimination)",
      "Join a workers' union for collective bargaining",
      "Contact Labour Officers for workplace disputes",
      "Seek legal advice before signing settlement agreements"
    ]
  },
  {
    id: 6,
    title: "Housing and Eviction Rights",
    icon: "🏠",
    steps: [
      "Landlords must give proper written notice before eviction",
      "Court order is required for lawful eviction",
      "Keep rent receipts and lease agreements",
      "Document property condition before moving in",
      "Know your rights: evictions without court orders are illegal",
      "Contact legal aid if facing unlawful eviction",
      "Apply for alternative accommodation through local authorities"
    ]
  }
];

const Guides = () => {
  const [openGuide, setOpenGuide] = useState<number | null>(null);
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {t('guides_title')}
              </h1>
              <p className="text-lg text-muted-foreground">
                {t('guides_subtitle')}
              </p>
            </div>

            <div className="space-y-4">
              {guides.map((guide) => (
                <Card key={guide.id} className="overflow-hidden">
                  <Collapsible
                    open={openGuide === guide.id}
                    onOpenChange={() => setOpenGuide(openGuide === guide.id ? null : guide.id)}
                  >
                    <CollapsibleTrigger asChild>
                      <Button
                        variant="ghost"
                        className="w-full p-6 h-auto flex items-center justify-between hover:bg-muted"
                      >
                        <div className="flex items-center gap-4 text-left">
                          <span className="text-3xl">{guide.icon}</span>
                          <h3 className="text-lg font-semibold">{guide.title}</h3>
                        </div>
                        {openGuide === guide.id ? (
                          <ChevronUp className="w-5 h-5 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-muted-foreground" />
                        )}
                      </Button>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="px-6 pb-6 pt-2">
                        <ol className="space-y-3">
                          {guide.steps.map((step, index) => (
                            <li key={index} className="flex gap-3">
                              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-sm flex items-center justify-center font-medium">
                                {index + 1}
                              </span>
                              <span className="text-sm leading-relaxed">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
              ))}
            </div>

            <div className="mt-12 p-6 bg-accent/10 border border-accent/20 rounded-lg">
              <p className="text-sm text-center">
                <strong>Need personalized guidance?</strong> Use our chatbot or contact legal aid organizations for specific advice.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Guides;
