import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, AlertCircle, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

const emergencyContacts = [
  {
    id: 1,
    name: "Police Emergency",
    number: "+263 995",
    description: "For immediate police assistance",
    category: "emergency"
  },
  {
    id: 2,
    name: "Ambulance Services",
    number: "+263 994",
    description: "Medical emergency response",
    category: "emergency"
  },
  {
    id: 3,
    name: "ZimRights Office",
    number: "+263 4 708118/9",
    description: "Human rights violations and legal support",
    category: "support"
  },
  {
    id: 4,
    name: "Musasa Project (GBV)",
    number: "+263 4 252105",
    description: "Gender-based violence assistance and counseling",
    category: "support"
  },
  {
    id: 5,
    name: "Zimbabwe Lawyers for Human Rights",
    number: "+263 4 705108/9",
    description: "Legal assistance hotline",
    category: "legal"
  },
  {
    id: 6,
    name: "Childline Zimbabwe",
    number: "+263 116",
    description: "Child protection and support",
    category: "support"
  }
];

const Emergency = () => {
  const { toast } = useToast();
  const { t } = useLanguage();

  const copyNumber = (number: string) => {
    navigator.clipboard.writeText(number);
    toast({
      title: "Number copied",
      description: "Phone number copied to clipboard",
    });
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                <AlertCircle className="w-8 h-8 text-accent" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {t('emergency_title')}
              </h1>
              <p className="text-lg text-muted-foreground">
                {t('emergency_subtitle')}
              </p>
            </div>

            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-8">
              <p className="text-sm text-center">
                <strong>{t('emergency_warning')}</strong> {t('emergency_warning_text')}
              </p>
            </div>

            <div className="grid gap-6">
              {emergencyContacts.map((contact) => (
                <Card key={contact.id} className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{contact.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {contact.description}
                      </p>
                      <div className="flex items-center gap-2 text-lg font-mono text-primary">
                        <Phone className="w-5 h-5" />
                        {contact.number}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="default"
                        className="gap-2"
                        onClick={() => window.location.href = `tel:${contact.number}`}
                      >
                        <Phone className="w-4 h-4" />
                        {t('emergency_call_now')}
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => copyNumber(contact.number)}
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-12 p-6 bg-muted rounded-lg">
              <h3 className="font-semibold mb-3">{t('emergency_safety_tips')}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>{t('emergency_tip_1')}</li>
                <li>{t('emergency_tip_2')}</li>
                <li>{t('emergency_tip_3')}</li>
                <li>{t('emergency_tip_4')}</li>
                <li>{t('emergency_tip_5')}</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Emergency;
