import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const Constitution = () => {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {t('constitution_title')}
              </h1>
              <p className="text-lg text-muted-foreground">
                {t('constitution_subtitle')}
              </p>
            </div>

            <Card className="p-6 mb-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-primary" />
                  <div>
                    <h2 className="text-xl font-semibold">{t('constitution_document_title')}</h2>
                    <p className="text-sm text-muted-foreground">{t('constitution_amendment')}</p>
                  </div>
                </div>
                <Button variant="outline" className="gap-2">
                  <Download className="w-4 h-4" />
                  {t('constitution_download_button')}
                </Button>
              </div>

              <div className="prose prose-sm max-w-none">
                <div className="bg-muted p-6 rounded-lg mb-6">
                  <h3 className="text-lg font-semibold mb-4">{t('constitution_chapter1_title')}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {t('constitution_chapter1_text')}
                  </p>
                </div>

                <div className="bg-muted p-6 rounded-lg mb-6">
                  <h3 className="text-lg font-semibold mb-4">{t('constitution_chapter4_title')}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {t('constitution_chapter4_text')}
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li>{t('constitution_right_life')}</li>
                    <li>{t('constitution_right_liberty')}</li>
                    <li>{t('constitution_right_dignity')}</li>
                    <li>{t('constitution_right_torture')}</li>
                    <li>{t('constitution_right_equality')}</li>
                    <li>{t('constitution_right_privacy')}</li>
                    <li>{t('constitution_right_assembly')}</li>
                    <li>{t('constitution_right_expression')}</li>
                    <li>{t('constitution_right_education')}</li>
                    <li>{t('constitution_right_health')}</li>
                  </ul>
                </div>

                <div className="bg-muted p-6 rounded-lg mb-6">
                  <h3 className="text-lg font-semibold mb-4">{t('constitution_full_access_title')}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t('constitution_full_access_text')}
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <a 
                      href="https://www.veritaszim.net/sites/veritas_d/files/Constitution%20of%20Zimbabwe%20Amendment%20%28No.%2020%29%20Act%2C%202013_0.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline text-sm"
                    >
                      {t('constitution_veritas_link')}
                    </a>
                    <a 
                      href="https://www.zhrc.org.zw/constitution/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline text-sm"
                    >
                      {t('constitution_zhrc_link')}
                    </a>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Constitution;
