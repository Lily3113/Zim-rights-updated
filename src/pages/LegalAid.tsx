import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Phone, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const legalAidProviders = [
  {
    id: 1,
    name: "Zimbabwe Human Rights NGO Forum",
    phone: "+263 4 770170-2",
    email: "info@hrforum.co.zw",
    location: "Harare",
    services: "Legal representation, human rights violations"
  },
  {
    id: 2,
    name: "Zimbabwe Lawyers for Human Rights (ZLHR)",
    phone: "+263 4 705108/9",
    email: "info@zlhr.org.zw",
    location: "Harare",
    services: "Free legal aid, constitutional cases"
  },
  {
    id: 3,
    name: "Legal Resources Foundation",
    phone: "+263 4 705244",
    email: "lrf@lrf.co.zw",
    location: "Harare, Bulawayo, Mutare",
    services: "Legal aid, paralegal services"
  },
  {
    id: 4,
    name: "Zimbabwe Women Lawyers Association (ZWLA)",
    phone: "+263 4 251830",
    email: "info@zwla.co.zw",
    location: "Harare",
    services: "Women's rights, domestic violence, family law"
  },
  {
    id: 5,
    name: "Counselling Services Unit (CSU)",
    phone: "+263 4 770504",
    email: "admin@csu.org.zw",
    location: "Harare",
    services: "Trauma counselling, legal referrals"
  },
  {
    id: 6,
    name: "ZimRights",
    phone: "+263 4 708118/9",
    email: "info@zimrights.org.zw",
    location: "Harare, Regional Offices",
    services: "Human rights advocacy, legal aid referrals"
  }
];

const LegalAid = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { t } = useLanguage();

  const filteredProviders = legalAidProviders.filter(provider =>
    provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    provider.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    provider.services.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {t('legal_aid_title')}
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                {t('legal_aid_subtitle')}
              </p>

              <div className="max-w-md mx-auto relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder={t('legal_aid_search')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="grid gap-6">
              {filteredProviders.map((provider) => (
                <Card key={provider.id} className="p-6 hover-lift">
                  <h3 className="text-xl font-semibold mb-4">{provider.name}</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">{t('legal_aid_phone')}</p>
                        <a 
                          href={`tel:${provider.phone}`}
                          className="text-sm text-primary hover:underline"
                        >
                          {provider.phone}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">{t('legal_aid_email')}</p>
                        <a 
                          href={`mailto:${provider.email}`}
                          className="text-sm text-primary hover:underline"
                        >
                          {provider.email}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">{t('legal_aid_location')}</p>
                        <p className="text-sm text-muted-foreground">{provider.location}</p>
                      </div>
                    </div>
                    <div className="pt-2 border-t">
                      <p className="text-sm font-medium mb-1">{t('legal_aid_services')}</p>
                      <p className="text-sm text-muted-foreground">{provider.services}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LegalAid;
