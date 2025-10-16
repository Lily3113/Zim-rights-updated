import { useState, useRef, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Bot, User } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface ChatbotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChatbotModal = ({ isOpen, onClose }: ChatbotModalProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm the ZimRights Assistant. I can help you understand your constitutional rights in Zimbabwe. You can ask me questions in English, Shona, or Ndebele. What would you like to know?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { currentLanguage } = useLanguage();

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Rights-related queries
    if (lowerMessage.includes("arrest") || lowerMessage.includes("detained")) {
      return "When arrested in Zimbabwe, you have several important rights:\n\n1. You must be informed of the reason for arrest\n2. You have the right to remain silent\n3. You must be brought before a court within 48 hours\n4. You have the right to legal representation\n5. You should not be tortured or treated inhumanly\n\nWould you like more details about any of these rights?";
    }
    
    if (lowerMessage.includes("police") || lowerMessage.includes("search")) {
      return "Police in Zimbabwe generally need a search warrant to search you or your property. However, searches without a warrant are allowed if:\n\n• You give consent\n• They have reasonable suspicion you're carrying illegal items\n• To prevent destruction of evidence\n• In emergency situations\n\nAlways ask to see the warrant and note the officer's details. Need help with a specific police interaction?";
    }
    
    if (lowerMessage.includes("legal aid") || lowerMessage.includes("lawyer")) {
      return "Zimbabwe has several organizations offering free legal aid:\n\n• Zimbabwe Lawyers for Human Rights: +263 4 705108/9\n• Legal Resources Foundation: +263 4 705244\n• Zimbabwe Women Lawyers Association: +263 4 251830\n\nYou can find more organizations in our Legal Aid Directory. Would you like information about a specific legal issue?";
    }
    
    if (lowerMessage.includes("emergency") || lowerMessage.includes("help") || lowerMessage.includes("danger")) {
      return "If you're in immediate danger:\n\n• Police Emergency: +263 995\n• Ambulance: +263 994\n• Musasa Project (GBV): +263 4 252105\n• ZimRights: +263 4 708118/9\n\nYou can find more emergency contacts in our Emergency Contacts page. Are you safe right now?";
    }
    
    if (lowerMessage.includes("work") || lowerMessage.includes("job") || lowerMessage.includes("fired")) {
      return "Under Zimbabwe's Labour Act, you have important employment rights:\n\n• Right to fair labor practices\n• Protection from unfair dismissal\n• Right to proper notice before termination\n• Right to a hearing for misconduct allegations\n• Right to join a trade union\n\nIf you've been unfairly dismissed, you can approach the Labour Court within 30 days. Would you like more specific information?";
    }
    
    if (lowerMessage.includes("evict") || lowerMessage.includes("rent") || lowerMessage.includes("landlord")) {
      return "Your housing rights in Zimbabwe:\n\n• Landlords must give proper written notice\n• A court order is required for lawful eviction\n• Evictions without court orders are illegal\n• Keep all rent receipts and lease agreements\n\nIf facing unlawful eviction, contact legal aid immediately. Do you need help with a specific housing issue?";
    }
    
    if (lowerMessage.includes("constitution") || lowerMessage.includes("chapter")) {
      return "Zimbabwe's Constitution (Amendment No. 20, 2013) is the supreme law. Chapter 4 contains the Declaration of Rights, protecting:\n\n• Right to life and human dignity\n• Personal liberty and security\n• Equality and non-discrimination\n• Freedom of expression and assembly\n• Right to education and healthcare\n\nYou can read the full Constitution on our Constitution page. Which rights would you like to know more about?";
    }
    
    if (lowerMessage.includes("vote") || lowerMessage.includes("election")) {
      return "Every Zimbabwean citizen has the right to:\n\n• Register as a voter\n• Vote in elections and referendums\n• Stand for public office\n• Free, fair, and regular elections\n\nElections must be conducted by secret ballot. Your vote is your right and should be exercised freely without intimidation.";
    }
    
    if (lowerMessage.includes("language") || lowerMessage.includes("shona") || lowerMessage.includes("ndebele")) {
      return "This platform supports three languages:\n• English\n• Shona (chiShona)\n• Ndebele (isiNdebele)\n\nYou can switch languages using the language selector at the top of the page. All content is available in your preferred language. Makorokoto! (Congratulations on using your rights!)";
    }
    
    // Greetings
    if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("mhoro") || lowerMessage.includes("sawubona")) {
      return "Hello! Welcome to ZimRights Assistant. I'm here to help you understand your constitutional rights. You can ask me about:\n\n• Your rights when arrested\n• Police interactions\n• Employment rights\n• Housing and eviction\n• Legal aid resources\n• Emergency contacts\n\nWhat would you like to know?";
    }
    
    // Default response
    return `I understand you're asking about "${userMessage}". I can help you with:\n\n• Constitutional rights and freedoms\n• Arrest and detention procedures\n• Legal aid and representation\n• Employment and labor rights\n• Housing and eviction laws\n• Emergency contacts\n• Police interaction guidelines\n\nCould you please rephrase your question or choose one of these topics? I'm here to help!`;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const response = generateResponse(input);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl h-[600px] flex flex-col p-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b">
          <DialogTitle className="flex items-center gap-2">
            <Bot className="w-6 h-6 text-primary" />
            ZimRights Assistant
          </DialogTitle>
          <p className="text-sm text-muted-foreground">
            Ask me about your constitutional rights in {currentLanguage.name}
          </p>
        </DialogHeader>

        <ScrollArea className="flex-1 px-6" ref={scrollAreaRef}>
          <div className="space-y-4 py-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-5 h-5 text-primary" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-3 ${
                    message.role === "user"
                      ? "bg-primary text-white"
                      : "bg-muted"
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">
                    {message.content}
                  </p>
                </div>
                {message.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-accent" />
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary" />
                </div>
                <div className="bg-muted rounded-lg px-4 py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="px-6 py-4 border-t">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about your rights..."
              className="flex-1"
            />
            <Button onClick={handleSend} size="icon" disabled={!input.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            This chatbot provides general information. For specific legal advice, consult a qualified lawyer.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ChatbotModal;
