import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, RefreshCw } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const quizQuestions: QuizQuestion[] = [
  {
    question: "What does Section 49 of Zimbabwe's Constitution guarantee?",
    options: [
      "Right to property",
      "Right to freedom of assembly and association",
      "Right to education",
      "Right to healthcare"
    ],
    correctAnswer: 1,
    explanation: "Section 49 guarantees every person the right to freedom of assembly and association, and the right not to assemble or associate with others."
  },
  {
    question: "According to the Constitution, when can police detain you without a warrant?",
    options: [
      "Anytime they want",
      "Only if you committed a serious crime",
      "If they reasonably suspect you committed an offense",
      "Never without a warrant"
    ],
    correctAnswer: 2,
    explanation: "Police can detain you if they reasonably suspect you have committed or are about to commit an offense, but you must be informed of your rights."
  },
  {
    question: "What right does Section 50 protect?",
    options: [
      "Right to privacy",
      "Right to demonstration and petition",
      "Right to vote",
      "Right to work"
    ],
    correctAnswer: 1,
    explanation: "Section 50 protects the right to demonstrate and petition peacefully and unarmed, and to present petitions to public authorities."
  },
  {
    question: "If arrested, what must happen within 48 hours?",
    options: [
      "You must be released",
      "You must be charged or brought before a court",
      "You must sign a confession",
      "You must pay bail"
    ],
    correctAnswer: 1,
    explanation: "Section 50 requires that detained persons must be brought before a court as soon as reasonably possible, and no later than 48 hours after arrest."
  },
  {
    question: "Which section guarantees freedom of expression and media?",
    options: [
      "Section 58",
      "Section 61",
      "Section 65",
      "Section 70"
    ],
    correctAnswer: 1,
    explanation: "Section 61 guarantees every person the right to freedom of expression and freedom of the media."
  }
];

export const RightsQuiz = () => {
  const { t } = useLanguage();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const handleAnswerSelect = (answerIndex: number) => {
    if (showExplanation) return;
    
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    
    if (answerIndex === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizComplete(false);
  };

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  if (quizComplete) {
    const percentage = (score / quizQuestions.length) * 100;
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-3xl">{t('quiz_complete')} 🎉</CardTitle>
            <CardDescription className="text-lg">
              {t('quiz_score')} {score} {t('quiz_out_of')} {quizQuestions.length}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="text-6xl font-bold text-primary mb-4">
                {percentage.toFixed(0)}%
              </div>
              <p className="text-muted-foreground text-lg">
                {percentage >= 80 ? t('quiz_excellent') :
                 percentage >= 60 ? t('quiz_good') :
                 t('quiz_keep_learning')}
              </p>
            </div>
            <Button onClick={handleRestart} className="w-full" size="lg">
              <RefreshCw className="mr-2 h-5 w-5" />
              {t('quiz_retake')}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const question = quizQuestions[currentQuestion];

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>{t('quiz_question')} {currentQuestion + 1} {t('quiz_of')} {quizQuestions.length}</span>
          <span>{t('quiz_score_label')} {score}</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">{question.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === question.correctAnswer;
              const showResult = showExplanation && isSelected;

              return (
                <Button
                  key={index}
                  variant={isSelected ? "default" : "outline"}
                  className={`w-full justify-start text-left h-auto py-4 px-4 ${
                    showResult && isCorrect ? "bg-green-500 hover:bg-green-600 border-green-500" :
                    showResult && !isCorrect ? "bg-destructive hover:bg-destructive border-destructive" : ""
                  }`}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showExplanation}
                >
                  <span className="flex items-center gap-3 flex-1">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-background/20 flex items-center justify-center text-sm font-semibold">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="flex-1">{option}</span>
                    {showResult && isCorrect && <CheckCircle2 className="h-5 w-5 flex-shrink-0" />}
                    {showResult && !isCorrect && <XCircle className="h-5 w-5 flex-shrink-0" />}
                  </span>
                </Button>
              );
            })}
          </div>

          {showExplanation && (
            <div className="mt-6 p-4 bg-muted rounded-lg space-y-3">
              <p className="font-semibold flex items-center gap-2">
                {selectedAnswer === question.correctAnswer ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <span className="text-green-500">{t('quiz_correct')}</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 text-destructive" />
                    <span className="text-destructive">{t('quiz_incorrect')}</span>
                  </>
                )}
              </p>
              <p className="text-sm">{question.explanation}</p>
              <Button onClick={handleNext} className="w-full mt-4">
                {currentQuestion < quizQuestions.length - 1 ? t('quiz_next') : t('quiz_see_results')}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
