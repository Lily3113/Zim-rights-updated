import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, Users, Target, Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {t('about_title')}
              </h1>
              <p className="text-lg text-muted-foreground">
                {t('about_subtitle')}
              </p>
            </div>

            <Card className="p-8 mb-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold mb-3">{t('about_our_mission')}</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {t('about_mission_text')}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 mb-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold mb-3">{t('about_what_we_do_title')}</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{t('about_rights_education_title')}</h3>
                      <p className="text-sm">
                        {t('about_rights_education_text')}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{t('about_legal_aid_connection_title')}</h3>
                      <p className="text-sm">
                        {t('about_legal_aid_connection_text')}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{t('about_emergency_support_title')}</h3>
                      <p className="text-sm">
                        {t('about_emergency_support_text')}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{t('about_interactive_resources_title')}</h3>
                      <p className="text-sm">
                        {t('about_interactive_resources_text')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-semibold mb-4">{t('about_contact_us')}</h2>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium mb-1">{t('about_phone_label')}</p>
                        <a href="tel:+263470811889" className="text-sm text-primary hover:underline">
                          +263 4 708118/9
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium mb-1">{t('about_email_label')}</p>
                        <a href="mailto:info@zimrights.org.zw" className="text-sm text-primary hover:underline">
                          info@zimrights.org.zw
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium mb-1">{t('about_address_label')}</p>
                        <p className="text-sm text-muted-foreground">
                          ZimRights House<br />
                          14 Coopers Road, Avondale<br />
                          Harare, Zimbabwe
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <div className="bg-primary/5 border border-primary/10 rounded-lg p-6 text-center">
              <p className="text-sm text-muted-foreground">
                <strong>{t('about_disclaimer_title')}</strong> {t('about_disclaimer_text')}
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;
