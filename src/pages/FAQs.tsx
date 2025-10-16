import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useLanguage } from "@/contexts/LanguageContext";

const faqs = [
  {
    id: 1,
    question: "What are my basic human rights in Zimbabwe?",
    answer: "Zimbabwe's Constitution guarantees fundamental rights including: right to life, human dignity, personal liberty, equality and non-discrimination, freedom from torture, privacy, freedom of expression, assembly, association, movement, political participation, education, and health care."
  },
  {
    id: 2,
    question: "Can the police search me or my home without a warrant?",
    answer: "Generally, no. Police need a search warrant issued by a magistrate. However, searches without a warrant are allowed in specific circumstances: if you consent, if there's reasonable suspicion you're carrying illegal items, to prevent evidence destruction, or in emergencies. Always ask to see the warrant and note details."
  },
  {
    id: 3,
    question: "What should I do if I'm arrested?",
    answer: "Stay calm and don't resist. Ask why you're being arrested and the officer's details. Exercise your right to remain silent. Request to contact a lawyer or family member immediately. Don't sign documents without legal advice. Request medical attention if needed. You must be brought before a court within 48 hours."
  },
  {
    id: 4,
    question: "How long can police detain me without charge?",
    answer: "You must be released, charged, or brought before a court within 48 hours of arrest (excluding weekends and public holidays). Detention beyond this violates your constitutional rights. Contact a lawyer immediately if this deadline is exceeded."
  },
  {
    id: 5,
    question: "Do I have the right to legal representation?",
    answer: "Yes, absolutely. The Constitution guarantees your right to legal representation at every stage of criminal proceedings. If you cannot afford a lawyer, you have the right to be informed about legal aid services. See our Legal Aid Directory for free legal assistance."
  },
  {
    id: 6,
    question: "Can I be fired from my job without notice?",
    answer: "No. The Labour Act requires employers to follow proper procedures. For misconduct, you're entitled to a hearing. For retrenchment, proper notice and compensation are required. Unfair dismissal can be challenged at the Labour Court within 30 days."
  },
  {
    id: 7,
    question: "What constitutes gender-based violence?",
    answer: "Gender-based violence includes physical abuse, sexual assault, emotional/psychological abuse, economic abuse, and harmful traditional practices. It's a violation of human rights. Contact Musasa Project (+263 4 252105) or police for immediate help."
  },
  {
    id: 8,
    question: "Can my landlord evict me without a court order?",
    answer: "No. Landlords must obtain a court order to evict you legally. They must give proper written notice and follow legal procedures. Evictions without a court order are illegal. Keep rent receipts and lease agreements as evidence."
  },
  {
    id: 9,
    question: "Do I need permission to hold a peaceful protest?",
    answer: "You need to notify authorities, not seek permission. The Constitution protects freedom of assembly. You must notify the regulating authority at least 7 days before the event. Notification should include date, time, place, and purpose."
  },
  {
    id: 10,
    question: "What is my right to freedom of expression?",
    answer: "You have the right to freedom of expression, including media freedom. This includes freedom to seek, receive, and communicate ideas. However, this right doesn't protect hate speech, incitement to violence, or defamation."
  },
  {
    id: 11,
    question: "Can police force me to unlock my phone?",
    answer: "This is a complex area. While police can seize your phone with a warrant, forcing you to unlock it may violate your right against self-incrimination. Seek immediate legal advice if faced with this situation."
  },
  {
    id: 12,
    question: "What should I do if my rights are violated?",
    answer: "Document everything (dates, times, witnesses, evidence). Report to police if it's a crime. Contact human rights organizations like ZimRights or Zimbabwe Lawyers for Human Rights. You can approach the courts for enforcement of your constitutional rights."
  },
  {
    id: 13,
    question: "Am I entitled to healthcare?",
    answer: "Yes. The Constitution recognizes the right to healthcare. The state must take reasonable measures to provide healthcare services. Emergency medical treatment cannot be refused. Public healthcare should be provided without discrimination."
  },
  {
    id: 14,
    question: "What are my rights as a child?",
    answer: "Children have special rights including: protection from harm, abuse, and exploitation; right to education; right to healthcare; right to family care; and prohibition of child marriage (under 18). Contact Childline (116) if a child's rights are violated."
  },
  {
    id: 15,
    question: "Can I be discriminated against based on my HIV status?",
    answer: "No. Discrimination based on HIV status violates the right to equality. Employment and healthcare discrimination on this basis is illegal. Your medical information is confidential. Contact legal aid if you face such discrimination."
  }
];

const FAQs = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/20 mb-4">
                <HelpCircle className="w-8 h-8 text-secondary-foreground" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {t('faqs_page_title')}
              </h1>
              <p className="text-lg text-muted-foreground">
                {t('faqs_page_subtitle')}
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <Card key={faq.id} className="overflow-hidden">
                  <Collapsible
                    open={openFaq === faq.id}
                    onOpenChange={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  >
                    <CollapsibleTrigger asChild>
                      <Button
                        variant="ghost"
                        className="w-full p-6 h-auto flex items-start justify-between hover:bg-muted text-left"
                      >
                        <div className="flex gap-3 flex-1">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-sm flex items-center justify-center font-medium mt-0.5">
                            {faq.id}
                          </span>
                          <h3 className="font-semibold">{faq.question}</h3>
                        </div>
                        {openFaq === faq.id ? (
                          <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0 ml-2" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0 ml-2" />
                        )}
                      </Button>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="px-6 pb-6 pt-2 pl-14">
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {faq.answer}
                        </p>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
              ))}
            </div>

            <div className="mt-12 p-6 bg-muted rounded-lg text-center">
              <p className="font-semibold mb-2">{t('faqs_still_questions')}</p>
              <p className="text-sm text-muted-foreground">
                {t('faqs_still_questions_text')}
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FAQs;
