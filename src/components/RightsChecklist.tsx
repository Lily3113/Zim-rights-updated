import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Users, Home, Briefcase, AlertTriangle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface ChecklistItem {
  id: string;
  text: string;
  importance: "high" | "medium" | "low";
}

interface ChecklistCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  items: ChecklistItem[];
}

const checklistData: ChecklistCategory[] = [
  {
    id: "police",
    title: "Police Encounters",
    icon: <Shield className="h-5 w-5" />,
    description: "Essential rights when dealing with police",
    items: [
      { id: "p1", text: "Know that you have the right to remain silent", importance: "high" },
      { id: "p2", text: "Ask if you are being detained or free to go", importance: "high" },
      { id: "p3", text: "Request to see a warrant before any search", importance: "high" },
      { id: "p4", text: "Keep your hands visible and avoid sudden movements", importance: "high" },
      { id: "p5", text: "Do not consent to searches if you don't want to", importance: "medium" },
      { id: "p6", text: "Ask for lawyer immediately if arrested", importance: "high" },
      { id: "p7", text: "Remember badge numbers and names of officers", importance: "medium" },
      { id: "p8", text: "Do not sign anything without legal advice", importance: "high" }
    ]
  },
  {
    id: "arrest",
    title: "If Arrested",
    icon: <AlertTriangle className="h-5 w-5" />,
    description: "Critical steps to protect your rights during arrest",
    items: [
      { id: "a1", text: "Remain calm and do not resist arrest", importance: "high" },
      { id: "a2", text: "State clearly: 'I wish to remain silent'", importance: "high" },
      { id: "a3", text: "Request a lawyer immediately", importance: "high" },
      { id: "a4", text: "Do not answer questions without your lawyer present", importance: "high" },
      { id: "a5", text: "Inform police of any medical conditions", importance: "high" },
      { id: "a6", text: "Request to call family or a friend", importance: "medium" },
      { id: "a7", text: "Note the time, place, and circumstances of arrest", importance: "medium" },
      { id: "a8", text: "Remember: You must be brought before court within 48 hours", importance: "high" }
    ]
  },
  {
    id: "protest",
    title: "Protests & Assembly",
    icon: <Users className="h-5 w-5" />,
    description: "Know your rights when exercising freedom of assembly",
    items: [
      { id: "pr1", text: "You have the right to peaceful protest (Section 59)", importance: "high" },
      { id: "pr2", text: "Protests must be peaceful and unarmed", importance: "high" },
      { id: "pr3", text: "Know the organizer's legal requirements", importance: "medium" },
      { id: "pr4", text: "Avoid carrying items that could be seen as weapons", importance: "high" },
      { id: "pr5", text: "Follow lawful police instructions", importance: "high" },
      { id: "pr6", text: "Document any police misconduct safely", importance: "medium" },
      { id: "pr7", text: "Keep emergency contact numbers handy", importance: "medium" }
    ]
  },
  {
    id: "property",
    title: "Property Rights",
    icon: <Home className="h-5 w-5" />,
    description: "Protecting your home and property rights",
    items: [
      { id: "h1", text: "No one can enter your home without permission or warrant", importance: "high" },
      { id: "h2", text: "Evictions must follow proper legal procedures", importance: "high" },
      { id: "h3", text: "Keep all property documents safe and accessible", importance: "high" },
      { id: "h4", text: "Photograph/document your property and belongings", importance: "medium" },
      { id: "h5", text: "Know your landlord's and tenant's rights", importance: "medium" },
      { id: "h6", text: "Report illegal evictions immediately", importance: "high" }
    ]
  },
  {
    id: "workplace",
    title: "Employment Rights",
    icon: <Briefcase className="h-5 w-5" />,
    description: "Essential workplace and labor rights",
    items: [
      { id: "w1", text: "You have the right to fair labor practices (Section 65)", importance: "high" },
      { id: "w2", text: "Keep copies of employment contracts and payslips", importance: "high" },
      { id: "w3", text: "Know your right to form/join trade unions", importance: "medium" },
      { id: "w4", text: "Understand your rights regarding working conditions", importance: "medium" },
      { id: "w5", text: "Document any workplace discrimination or harassment", importance: "high" },
      { id: "w6", text: "Know the proper dismissal procedures", importance: "high" }
    ]
  }
];

export const RightsChecklist = () => {
  const { t } = useLanguage();
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const handleCheckChange = (itemId: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const getProgressForCategory = (category: ChecklistCategory) => {
    const checked = category.items.filter(item => checkedItems[item.id]).length;
    return (checked / category.items.length) * 100;
  };

  const totalItems = checklistData.reduce((sum, cat) => sum + cat.items.length, 0);
  const totalChecked = Object.values(checkedItems).filter(Boolean).length;
  const overallProgress = (totalChecked / totalItems) * 100;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="text-center">
          <CardTitle>{t('checklist_progress')}</CardTitle>
          <CardDescription>
            {t('checklist_track')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>{t('checklist_overall')}</span>
              <span className="font-semibold">{totalChecked} / {totalItems}</span>
            </div>
            <Progress value={overallProgress} className="h-2" />
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="police" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          {checklistData.map((category) => (
            <TabsTrigger key={category.id} value={category.id} className="text-xs">
              <span className="hidden sm:inline">{category.title}</span>
              <span className="sm:hidden">{category.icon}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {checklistData.map((category) => (
          <TabsContent key={category.id} value={category.id}>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    {category.icon}
                  </div>
                  <div>
                    <CardTitle>{category.title}</CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </div>
                </div>
                <div className="pt-4">
                  <Progress value={getProgressForCategory(category)} className="h-2" />
                  <p className="text-sm text-muted-foreground mt-2">
                    {category.items.filter(item => checkedItems[item.id]).length} {t('quiz_of')} {category.items.length} {t('checklist_completed')}
                  </p>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {category.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <Checkbox
                        id={item.id}
                        checked={checkedItems[item.id] || false}
                        onCheckedChange={() => handleCheckChange(item.id)}
                        className="mt-1"
                      />
                      <label
                        htmlFor={item.id}
                        className="flex-1 text-sm cursor-pointer leading-relaxed"
                      >
                        <span className={checkedItems[item.id] ? "line-through text-muted-foreground" : ""}>
                          {item.text}
                        </span>
                        {item.importance === "high" && (
                          <span className="ml-2 text-xs font-semibold text-destructive">{t('checklist_critical')}</span>
                        )}
                      </label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};
