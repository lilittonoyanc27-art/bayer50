import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  RefreshCw, 
  HelpCircle, 
  BookOpen, 
  CheckCircle, 
  XSquare, 
  Volume2, 
  VolumeX, 
  ChevronDown, 
  ChevronUp, 
  Send, 
  Copy, 
  History, 
  Check, 
  Flame, 
  AlertTriangle, 
  Award,
  BookMarked,
  Search,
  Globe,
  Plus,
  ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { questionItems, QuestionItem, AnswerOption } from "./questions";

interface CorrectionItem {
  original: string;
  corrected: string;
  explanationArm: string;
}

interface ValidationResult {
  correct: boolean;
  grade: number;
  improvedAnswer: string;
  corrections: CorrectionItem[];
  feedbackArm: string;
}

export default function App() {
  // Fixed UI Language to Armenian
  const uiLang = "arm";
  
  // App navigation state
  const [activeTab, setActiveTab] = useState<"all" | "ticket" | "single">("ticket");

  // Mode States
  const [selectedQuestion, setSelectedQuestion] = useState<QuestionItem | null>(questionItems[0]);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Ticket Mode States (Exam ticket usually has 3 random questions)
  const [ticketQuestions, setTicketQuestions] = useState<QuestionItem[]>([]);
  const [ticketNumber, setTicketNumber] = useState<number>(0);
  const [activeTicketIndex, setActiveTicketIndex] = useState<number>(0); // 0, 1 or 2 inside the ticket

  // Answer state dictionary (keyed by question.id)
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: string }>({});
  // Checking results dictionary
  const [checkingResults, setCheckingResults] = useState<{ [key: number]: ValidationResult }>({});
  // Loading status dictionary
  const [isLoading, setIsLoading] = useState<{ [key: number]: boolean }>({});
  // Error state dictionary
  const [valErrors, setValErrors] = useState<{ [key: number]: string }>({});
  
  // Expanded reference answers dictionary
  const [expandedAnswers, setExpandedAnswers] = useState<{ [key: number]: boolean }>({});

  // Audio configuration & feedback
  const [audioSupported, setAudioSupported] = useState(false);
  const [isPlayingId, setIsPlayingId] = useState<string | null>(null);

  // Stats State
  const [solvedCount, setSolvedCount] = useState<number>(0);
  const [averageGrade, setAverageGrade] = useState<number>(0);
  const [streakDays, setStreakDays] = useState<number>(1);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Auto-hide confirm state after 4 seconds
  useEffect(() => {
    if (showResetConfirm) {
      const timer = setTimeout(() => {
        setShowResetConfirm(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [showResetConfirm]);

  // Load basic stats from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedSolved = localStorage.getItem("sp_solved_count");
      const storedAvg = localStorage.getItem("sp_avg_grade");
      const storedAnswers = localStorage.getItem("sp_user_answers");
      const storedStreak = localStorage.getItem("sp_streak");
      
      setAudioSupported('speechSynthesis' in window);

      if (storedSolved) setSolvedCount(parseInt(storedSolved));
      if (storedAvg) setAverageGrade(parseFloat(storedAvg));
      if (storedStreak) setStreakDays(parseInt(storedStreak));
      if (storedAnswers) {
        try {
          setUserAnswers(JSON.parse(storedAnswers));
        } catch (e) {
          console.error(e);
        }
      }

      // Generate initial ticket
      handleDrawTicket();
    }
  }, []);

  // Save user answers to local storage
  const saveAnswersToLocal = (newAnswers: { [key: number]: string }) => {
    setUserAnswers(newAnswers);
    localStorage.setItem("sp_user_answers", JSON.stringify(newAnswers));
  };

  // Helper translations for UI layout
  const text = {
    arm: {
      title: "Իսպաներենի քննական պրակտիկում",
      subtitle: "Բանավոր քննության նախապատրաստում (Հայերեն / Իսպաներեն)",
      ticketMode: "Քննական Տոմս 3Դ",
      allMode: "Բոլոր 20 Հարցերը",
      singleMode: "Պատահական Հարց",
      pullBtn: "Վերցնել պատահական 3Դ տոմս",
      pullBtnSingle: "Պատահական հարց",
      ticketLabel: "ՏՈՄՍ №",
      questionsCount: "3 հարց",
      answerPlaceholder: "Գրեք ձեր պատասխանը իսպաներենով այստեղ...",
      checkBtn: "Ստուգել պատասխանը",
      checking: "Քերականության ստուգում...",
      possibleAnswers: "Respuestas posibles (Պատասխանների տարբերակներ)",
      hideAnswers: "Թաքցնել պատասխանները",
      noMistakes: "Հիանալի է: Ոչ մի սխալ չի հայտնաբերվել:",
      explanation: "Բացատրություն",
      original: "Ձեր տարբերակը",
      corrected: "Խորհուրդ է տրվում",
      gradeLabel: "Գնահատական",
      improvedLabel: "Բարելավված տարբերակը",
      copied: "Պատճենված է:",
      copyBtn: "Պատճենել բարելավված տարբերակը",
      searchPlaceholder: "Փնտրել հարցեր (իսպաներեն կամ հայերեն)...",
      statsTitle: "Ձեր ակտիվությունը",
      statsSolved: "Ստուգված պատասխաններ",
      statsAvg: "Միջին միավորը",
      statsStreak: "Օրերի քանակը",
      useModelAnswer: "Օգտագործել այս տարբերակը",
      historyHelp: "Յուրաքանչյուր տոմս բաղկացած է 20 խոսակցական հարցերից:",
      audioHint: "Լսել արտասանությունը",
      ticketProgress: "Հարց {cur}-ը {total}-ից",
      tryAnother: "Այլ տոմս",
      successHint: "Հիանալի պատրաստված պատասխան:",
      errorHeader: "Սխալ տեղի ունեցավ ստուգման ժամանակ: Փորձեք կրկին:",
      resetBtn: "Մաքրել տվյալները",
      resetConfirm: "Համոզվա՞ծ եք",
    }
  };

  // Drawer status generator
  const toggleAnswers = (id: number) => {
    setExpandedAnswers(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Text-To-Speech Pronunciation engine
  const handleSpeak = (phrase: string, elementId: string) => {
    if (!('speechSynthesis' in window)) return;
    
    // Stop current speech if any
    window.speechSynthesis.cancel();
    
    if (isPlayingId === elementId) {
      setIsPlayingId(null);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(phrase);
    utterance.lang = "es-ES";
    
    // Find spanish native voice if possible
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.startsWith("es-ES") || v.lang.startsWith("es"));
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => {
      setIsPlayingId(null);
    };

    setIsPlayingId(elementId);
    window.speechSynthesis.speak(utterance);
  };

  // Generate a random Ticket containing exactly 3 random questions
  const handleDrawTicket = () => {
    // Generate a beautiful ticket number
    const randomTicketNumber = Math.floor(Math.random() * 90) + 10;
    setTicketNumber(randomTicketNumber);

    // Shuffle and pick 3 unique items
    const shuffled = [...questionItems].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 3);
    
    setTicketQuestions(selected);
    setActiveTicketIndex(0);
    // Automatically focus the first question of this ticket
    setSelectedQuestion(selected[0]);
  };

  // Generate a single random question
  const handleRandomSingleQuestion = () => {
    const randomQuestion = questionItems[Math.floor(Math.random() * questionItems.length)];
    setSelectedQuestion(randomQuestion);
  };

  // Reset all state, answers, grades, and localStorage
  const handleResetAll = () => {
    if (!showResetConfirm) {
      setShowResetConfirm(true);
      return;
    }
    setUserAnswers({});
    setCheckingResults({});
    setSolvedCount(0);
    setAverageGrade(0);
    setStreakDays(1);
    localStorage.removeItem("sp_solved_count");
    localStorage.removeItem("sp_avg_grade");
    localStorage.removeItem("sp_user_answers");
    localStorage.removeItem("sp_streak");
    setShowResetConfirm(false);
  };

  // Fill input text field with one of the prebult model answers for high accessibility
  const handleInjectModelAnswer = (questionId: number, answerText: string) => {
    const nextAnswers = { ...userAnswers, [questionId]: answerText };
    saveAnswersToLocal(nextAnswers);
  };

  // Check the answer written by the user via Express Server side Gemini call
  const handleCheckAnswer = async (question: QuestionItem) => {
    const answerText = userAnswers[question.id] || "";
    if (!answerText.trim()) return;

    setIsLoading(prev => ({ ...prev, [question.id]: true }));
    setValErrors(prev => ({ ...prev, [question.id]: "" }));

    try {
      const response = await fetch("/api/check-answer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: question.spanish,
          armenianQuestion: question.armenian,
          answer: answerText,
          expectedAnswers: question.answers,
        }),
      });

      if (!response.ok) {
        throw new Error("HTTP error " + response.status);
      }

      const result: ValidationResult = await response.json();
      
      // Update result state
      setCheckingResults(prev => ({ ...prev, [question.id]: result }));

      // Process global stats
      const nextSolvedCount = solvedCount + 1;
      setSolvedCount(nextSolvedCount);
      localStorage.setItem("sp_solved_count", nextSolvedCount.toString());

      const nextAvg = averageGrade === 0 
        ? result.grade 
        : Math.round(((averageGrade * solvedCount) + result.grade) / nextSolvedCount);
      
      setAverageGrade(nextAvg);
      localStorage.setItem("sp_avg_grade", nextAvg.toString());

    } catch (err: any) {
      console.error(err);
      setValErrors(prev => ({
        ...prev,
        [question.id]: err.message || "Ошибка подключения к серверу проверки."
      }));
    } finally {
      setIsLoading(prev => ({ ...prev, [question.id]: false }));
    }
  };

  // Utility to handle copy
  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filter questions for the list view
  const filteredQuestions = questionItems.filter(q => 
    q.spanish.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.armenian.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0b0e14] text-slate-100 flex flex-col selection:bg-indigo-500/30 antialiased font-sans">
      
      {/* Premium Header Container */}
      <header className="sticky top-0 z-40 bg-[#0f1322]/85 backdrop-blur-md border-b border-white/10 shadow-lg px-4 py-3 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          
          {/* Logo and Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#4f46e5] flex items-center justify-center text-white font-mono shadow-md shadow-indigo-500/20">
              <span className="font-display font-bold text-lg text-white">3D</span>
            </div>
            <div>
              <h1 className="text-xl font-display font-bold tracking-tight text-white flex items-center gap-2">
                {text[uiLang].title} 
                <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-semibold border border-indigo-500/30 font-display">ARM-ESP</span>
              </h1>
              <p className="text-xs text-slate-400 font-medium">
                {text[uiLang].subtitle}
              </p>
            </div>
          </div>

          {/* Configuration and Controls */}
          <div className="flex items-center flex-wrap gap-2.5 sm:justify-end">
            
            {/* Quick stats badges */}
            <div className="flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/20 text-orange-400 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-inner">
              <Flame className="w-4 h-4 text-orange-400 fill-orange-400/50" />
              <span>{streakDays} օր</span>
            </div>

            <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-inner">
              <Award className="w-4 h-4 text-emerald-400" />
              <span>{solvedCount} պատ.</span>
            </div>

            <div className="flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-inner">
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>{averageGrade}% միավոր</span>
            </div>

            {/* Reset Stats / Progress Button */}
            <button
              onClick={handleResetAll}
              id="reset-stats-button"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border cursor-pointer ${
                showResetConfirm
                  ? "bg-rose-500/15 border-rose-500/40 text-rose-300 hover:bg-rose-500/25 animate-pulse"
                  : "bg-slate-500/10 border-white/10 text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/5"
              }`}
              title={text[uiLang].resetBtn}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${showResetConfirm ? "animate-spin text-rose-300" : "text-slate-400"}`} />
              <span>
                {showResetConfirm ? text[uiLang].resetConfirm : text[uiLang].resetBtn}
              </span>
            </button>

          </div>
        </div>
      </header>

      {/* Main Layout Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 sm:px-6 flex flex-col gap-6">
        
        {/* Navigation Tabs */}
        <div className="flex items-center justify-between border-b border-white/10 pb-px">
          <div className="flex gap-1">
            <button
              onClick={() => {
                setActiveTab("ticket");
                // Reset ticket focus
                if (ticketQuestions.length > 0) {
                  setSelectedQuestion(ticketQuestions[activeTicketIndex]);
                }
              }}
              className={`pb-3 px-4 text-sm font-medium border-b-2 transition-all relative cursor-pointer ${
                activeTab === "ticket"
                  ? "border-[#4f46e5] text-white"
                  : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                {text[uiLang].ticketMode}
              </span>
              {activeTab === "ticket" && (
                <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4f46e5]" />
              )}
            </button>
            
            <button
              onClick={() => {
                setActiveTab("all");
                setSelectedQuestion(questionItems[0]);
              }}
              className={`pb-3 px-4 text-sm font-medium border-b-2 transition-all relative cursor-pointer ${
                activeTab === "all"
                  ? "border-[#4f46e5] text-white"
                  : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2">
                <BookMarked className="w-4 h-4" />
                {text[uiLang].allMode}
              </span>
              {activeTab === "all" && (
                <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4f46e5]" />
              )}
            </button>

            <button
              onClick={() => {
                setActiveTab("single");
                handleRandomSingleQuestion();
              }}
              className={`pb-3 px-4 text-sm font-medium border-b-2 transition-all relative cursor-pointer ${
                activeTab === "single"
                  ? "border-[#4f46e5] text-white"
                  : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4" />
                {text[uiLang].singleMode}
              </span>
              {activeTab === "single" && (
                <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4f46e5]" />
              )}
            </button>
          </div>

          <p className="hidden md:block text-xs font-mono text-slate-500 font-sans">
            {text[uiLang].historyHelp}
          </p>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT SIDEBAR / SELECTOR */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            
            {/* TICKET MODE ACTIONS */}
            {activeTab === "ticket" && (
              <div className="bg-[#1a1f2e] p-5 rounded-2xl border border-white/10 shadow-2xl flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-display font-bold text-white">
                      {text[uiLang].ticketLabel}{ticketNumber}
                    </span>
                    <span className="bg-[#4f46e5]/15 text-[#93c5fd] text-xxs px-2.5 py-0.5 rounded-full font-medium border border-[#4f46e5]/30">
                      {text[uiLang].questionsCount}
                    </span>
                  </div>
                  <button
                    onClick={handleDrawTicket}
                    className="p-1 px-2.5 rounded-lg bg-[#4f46e5]/20 hover:bg-[#4f46e5]/35 text-[#a5b4fc] font-medium text-xs flex items-center gap-1.5 transition-all border border-[#4f46e5]/35 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{text[uiLang].tryAnother}</span>
                  </button>
                </div>

                <div className="flex flex-col gap-2.5 mt-1">
                  {ticketQuestions.map((q, idx) => {
                    const isSelected = selectedQuestion?.id === q.id;
                    const isChecked = !!checkingResults[q.id];
                    const score = checkingResults[q.id]?.grade;

                    return (
                      <button
                        key={q.id}
                        id={`ticket-item-${q.id}`}
                        onClick={() => {
                          setActiveTicketIndex(idx);
                          setSelectedQuestion(q);
                        }}
                        className={`w-full p-4 text-left rounded-xl transition-all border flex items-start gap-3 relative overflow-hidden group cursor-pointer ${
                          isSelected
                            ? "bg-[#4f46e5] border-[#4f46e5] text-white shadow-lg shadow-indigo-600/20"
                            : "bg-[#131722]/80 hover:bg-[#131722] border-white/5 hover:border-white/10 text-slate-300"
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-display font-bold text-sm shrink-0 ${
                          isSelected ? "bg-white/20 text-white" : "bg-[#1d2438] text-slate-400"
                        }`}>
                          {idx + 1}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <p className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${isSelected ? "text-indigo-200" : "text-slate-500"}`}>
                            Pregunta {idx + 1}
                          </p>
                          <p className={`text-sm leading-relaxed transition-colors ${isSelected ? "font-semibold text-white" : "font-normal text-slate-300 group-hover:text-white"}`}>
                            {q.spanish}
                          </p>
                        </div>

                        {isChecked && (
                          <div className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md shrink-0 ${
                            isSelected 
                              ? "bg-white text-[#4f46e5]" 
                              : score && score >= 80 
                                ? "bg-emerald-500/15 border border-emerald-500/30 text-emerald-400" 
                                : "bg-amber-500/15 border border-amber-500/30 text-amber-400"
                          }`}>
                            {score}%
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ALL TOPICS MODE SEARCH & FILTER */}
            {activeTab === "all" && (
              <div className="bg-[#1a1f2e] p-5 rounded-2xl border border-white/10 shadow-2xl flex flex-col gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={text[uiLang].searchPlaceholder}
                    className="w-full pl-9 pr-4 py-2.5 text-sm bg-[#0f1322] text-[#f8fafc] focus:bg-[#0b0e14] placeholder-slate-500 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-sans"
                  />
                </div>

                <div className="flex flex-col gap-1.5 max-h-[480px] overflow-y-auto pr-1">
                  {filteredQuestions.map((q) => {
                    const isSelected = selectedQuestion?.id === q.id;
                    const isChecked = !!checkingResults[q.id];
                    
                    return (
                      <button
                        key={q.id}
                        id={`all-question-item-${q.id}`}
                        onClick={() => setSelectedQuestion(q)}
                        className={`w-full p-3 text-left rounded-xl transition-all border text-xs flex justify-between items-center gap-2 cursor-pointer ${
                          isSelected
                            ? "bg-[#4f46e5] text-white border-indigo-500 font-medium"
                            : "bg-[#131722]/80 hover:bg-[#131722] border-white/5 text-slate-300"
                        }`}
                      >
                        <div className="truncate flex-1">
                          <span className="font-mono text-slate-500 mr-2">Q{String(q.id).padStart(2, '0')}</span>
                          {q.spanish}
                        </div>
                        {isChecked && (
                          <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 shadow-lg shadow-emerald-400" />
                        )}
                      </button>
                    );
                  })}
                  {filteredQuestions.length === 0 && (
                    <p className="text-center text-xs text-slate-400 py-6">Ոչինչ չի գտնվել</p>
                  )}
                </div>
              </div>
            )}

            {/* SINGLE RANDOM MODE ACTION */}
            {activeTab === "single" && (
              <div className="bg-[#1a1f2e] p-5 rounded-2xl border border-white/10 shadow-2xl flex flex-col gap-3 text-center">
                <p className="text-xs text-slate-400 font-medium leading-relaxed font-sans">
                  Մակարդակի պատահական ստուգում
                </p>
                <button
                  onClick={handleRandomSingleQuestion}
                  className="w-full py-3 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white font-medium text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-600/20 cursor-pointer active:scale-98"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>{text[uiLang].pullBtnSingle}</span>
                </button>
              </div>
            )}

            {/* REFERENCE GUIDE BOX */}
            <div className="bg-linear-to-b from-[#131722] to-[#0b0e14] text-slate-300 p-4 rounded-xl border border-white/5 shadow-xl flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-indigo-400" />
                <h3 className="font-display font-semibold text-sm text-white">
                  Ուսուցման օգնություն
                </h3>
              </div>
              <p className="text-[11px] leading-relaxed font-sans text-slate-400">
                Օգտագործեք արհեստական բանականությունը իսպաներենի անսահմանափակ պրակտիկայի համար: Գրեք ձեր տարբերակը և ստացեք արագ գնահատական:
              </p>
              
              <div className="border-t border-white/5 pt-2.5 flex items-center justify-between text-slate-500 text-[10px] font-mono">
                <span>Total DB Capacity:</span>
                <span className="text-white font-bold">20 Exam items</span>
              </div>
            </div>

          </div>

          {/* MAIN WORKING STAGE */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            
            <AnimatePresence mode="wait">
              {selectedQuestion ? (
                <motion.div
                  key={selectedQuestion.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="bg-[#1a1f2e] rounded-3xl border border-white/10 shadow-2xl overflow-hidden"
                >
                  {/* Modern 3D Ticket Deck container */}
                  <div className="ticket-deck mt-2 select-none relative overflow-hidden bg-linear-to-b from-indigo-950/25 to-slate-950/10 p-6 rounded-t-3xl border-b border-white/10 flex flex-col items-center justify-center">
                    
                    {/* Decorative tilted background layers for rich depth */}
                    <div className="absolute w-[440px] h-[210px] bg-indigo-600/10 border border-indigo-500/10 transform rotate-[-4deg] translate-y-2 rounded-2xl z-0 pointer-events-none blur-[1px]"></div>
                    <div className="absolute w-[465px] h-[220px] bg-indigo-500/20 border border-indigo-500/20 transform rotate-[-1deg] translate-y-1 rounded-2xl z-1 pointer-events-none"></div>
                    
                    {/* Primary 3D Ticket card */}
                    <div className="ticket-card relative w-full max-w-[490px] h-[230px] bg-linear-to-br from-[#1d4ed8] to-[#4f46e5] rounded-2xl p-6 shadow-2xl border border-white/20 flex flex-col justify-between z-10 transition-transform duration-300">
                      
                      {/* Dashed outer ticket aesthetic border */}
                      <div className="absolute top-2.5 left-2.5 right-2.5 bottom-2.5 border border-dashed border-white/25 rounded-xl pointer-events-none"></div>
                      
                      {/* Ticket metadata header */}
                      <div className="flex items-center justify-between z-10">
                        <span className="text-[10px] font-mono font-black tracking-widest text-[#a5b4fc] uppercase">
                          {`ՔՆՆԱԿԱՆ ՏՈՄՍ №${String(selectedQuestion.id).padStart(2, '0')}`}
                        </span>
                        <span className="bg-white text-[#4f46e5] text-[10px] px-2 py-0.5 rounded-md font-extrabold uppercase tracking-wide shadow-sm">
                          NIVEL A1-A2
                        </span>
                      </div>

                      {/* Questions centered content */}
                      <div className="z-10 text-center my-auto flex flex-col gap-1 px-4">
                        <h2 className="text-xl md:text-2xl font-display font-semibold text-white tracking-tight leading-snug break-words">
                          {selectedQuestion.spanish}
                        </h2>
                        <p className="text-xs md:text-sm text-indigo-100/90 font-sans tracking-wide leading-relaxed mt-1">
                          {selectedQuestion.armenian}
                        </p>
                      </div>

                      {/* Ticket footer detail */}
                      <div className="flex items-center justify-between z-10 border-t border-white/15 pt-2.5 mt-1">
                        <span className="text-[9px] font-mono tracking-wider font-extrabold text-blue-200">
                          A1-A2 EXAMEN DE ESPAÑOL
                        </span>
                        
                        {audioSupported && (
                          <button
                            onClick={() => handleSpeak(selectedQuestion.spanish, `q-${selectedQuestion.id}`)}
                            className="px-2.5 py-1 bg-white hover:bg-slate-100 text-indigo-700 rounded-md font-bold text-[10px] transition-all flex items-center gap-1.5 hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
                          >
                            <Volume2 className={`w-3.5 h-3.5 ${isPlayingId === `q-${selectedQuestion.id}` ? "text-indigo-600 animate-bounce" : ""}`} />
                            <span>Լսել</span>
                          </button>
                        )}
                      </div>

                    </div>
                  </div>

                  {/* Stage Input core block */}
                  <div className="p-6 md:p-8 flex flex-col gap-5">
                    
                    {/* Collapsible reference options */}
                    <div className="border border-white/10 rounded-2xl overflow-hidden bg-[#131722]">
                      
                      <button
                        onClick={() => toggleAnswers(selectedQuestion.id)}
                        className="w-full flex items-center justify-between p-4 bg-[#131722] hover:bg-[#1f2538] text-sm font-semibold text-slate-300 transition-all border-b border-white/5 cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-indigo-400" />
                          <span>{text[uiLang].possibleAnswers}</span>
                        </span>
                        
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded-md border border-indigo-500/20">
                            {selectedQuestion.answers.length} տարբերակ
                          </span>
                          {expandedAnswers[selectedQuestion.id] ? (
                            <ChevronUp className="w-4 h-4 text-slate-400" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-slate-400" />
                          )}
                        </div>
                      </button>

                      {expandedAnswers[selectedQuestion.id] && (
                        <div className="p-4 flex flex-col gap-3 bg-[#131722] divide-y divide-white/5">
                          {selectedQuestion.answers.map((ans, aIdx) => (
                            <div key={aIdx} className={`pt-3 first:pt-0 flex flex-col md:flex-row md:items-center justify-between gap-3 text-slate-300 ${aIdx > 0 ? "pt-3 border-t border-white/5" : ""}`}>
                              
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <p className="text-sm font-semibold font-sans text-indigo-300 tracking-wide select-all">
                                    {ans.spanish}
                                  </p>
                                  {audioSupported && (
                                    <button
                                      onClick={() => handleSpeak(ans.spanish, `ans-${selectedQuestion.id}-${aIdx}`)}
                                      className="p-1 text-slate-500 hover:text-indigo-400 rounded-full hover:bg-white/5 transition-all cursor-pointer"
                                      title="Լսել"
                                    >
                                      <Volume2 className={`w-3.5 h-3.5 ${isPlayingId === `ans-${selectedQuestion.id}-${aIdx}` ? "text-indigo-400 animate-bounce" : ""}`} />
                                    </button>
                                  )}
                                </div>
                                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5 font-sans">
                                  <span className="text-indigo-500/50">|</span> 
                                  {ans.armenian}
                                </p>
                              </div>

                              <button
                                onClick={() => handleInjectModelAnswer(selectedQuestion.id, ans.spanish)}
                                className="px-3 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 font-medium text-xxs rounded-lg border border-indigo-500/25 transition-all shrink-0 flex items-center gap-1 self-start md:self-center cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                <span>{text[uiLang].useModelAnswer}</span>
                              </button>

                            </div>
                          ))}
                        </div>
                      )}

                    </div>

                    {/* TextArea for custom answers */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor={`answer-input-${selectedQuestion.id}`} className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex justify-between font-sans">
                        <span>Գրեք պատասխանը:</span>
                        <span className="font-mono text-[10px] text-indigo-400">Spanish only</span>
                      </label>

                      <div className="relative">
                        <textarea
                          id={`answer-input-${selectedQuestion.id}`}
                          value={userAnswers[selectedQuestion.id] || ""}
                          onChange={(e) => {
                            const next = { ...userAnswers, [selectedQuestion.id]: e.target.value };
                            saveAnswersToLocal(next);
                          }}
                          placeholder={text[uiLang].answerPlaceholder}
                          rows={3}
                          className="w-full p-4 rounded-2xl border border-white/10 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-[#0f1322] text-white placeholder-slate-600 font-sans text-sm md:text-base leading-relaxed tracking-wide transition-all shadow-inner"
                        />
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      
                      {/* Evaluate check button */}
                      <button
                        onClick={() => handleCheckAnswer(selectedQuestion)}
                        disabled={!(userAnswers[selectedQuestion.id] || "").trim() || isLoading[selectedQuestion.id]}
                        className={`flex-1 py-3 px-5 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer active:scale-98  ${
                          !(userAnswers[selectedQuestion.id] || "").trim()
                            ? "bg-[#1f2538] text-slate-500 border border-white/5 cursor-not-allowed shadow-none"
                            : isLoading[selectedQuestion.id]
                              ? "bg-slate-700 cursor-wait shadow-none"
                              : "bg-[#4f46e5] hover:bg-[#4338ca] shadow-indigo-500/10 border border-indigo-500/25"
                        }`}
                      >
                        {isLoading[selectedQuestion.id] ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>{text[uiLang].checking}</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4.5 h-4.5 text-indigo-300" />
                            <span>{text[uiLang].checkBtn}</span>
                          </>
                        )}
                      </button>

                      {/* Next button helper (Ticket Mode only) */}
                      {activeTab === "ticket" && (
                        <button
                          onClick={() => {
                            const nextIndex = (activeTicketIndex + 1) % 3;
                            setActiveTicketIndex(nextIndex);
                            setSelectedQuestion(ticketQuestions[nextIndex]);
                          }}
                          className="px-5 py-3 rounded-xl border border-white/10 hover:bg-white/5 text-slate-300 transition-all font-semibold text-sm flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <span>Հաջորդ հարցը</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}

                    </div>

                    {/* Connection/Service Errors */}
                    {valErrors[selectedQuestion.id] && (
                      <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-300 text-xs flex gap-3 items-start font-sans">
                        <AlertTriangle className="w-5 h-5 shrink-0 text-rose-400" />
                        <div>
                          <p className="font-bold">{text[uiLang].errorHeader}</p>
                          <p className="opacity-90 mt-1 font-mono">{valErrors[selectedQuestion.id]}</p>
                        </div>
                      </div>
                    )}

                    {/* GEMINI FEEDBACK RESULT DISPLAY CONTAINER === */}
                    {checkingResults[selectedQuestion.id] && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="border border-white/10 rounded-2xl overflow-hidden shadow-2xl bg-[#131722]"
                      >
                        {/* Grade Header Panel */}
                        <div className="p-4 bg-[#1a1f2e] flex flex-wrap items-center justify-between gap-4 border-b border-white/10">
                          
                          <div className="flex items-center gap-3">
                            <span className={`w-3 h-3 rounded-full ${
                              checkingResults[selectedQuestion.id].correct 
                                ? "bg-emerald-400 shadow-md shadow-emerald-400 animate-pulse" 
                                : "bg-amber-400"
                            }`} />
                            <div>
                              <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider font-sans">
                                ՊԱՏԱՍԽԱՆԻ ԿԱՐԳԱՎԻՃԱԿԸ
                              </p>
                              <p className="text-sm font-bold text-white">
                                {checkingResults[selectedQuestion.id].correct 
                                  ? "✓ Ճիշտ է / Ընդունելի"
                                  : "✗ Ունի սխալներ"}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-slate-400 uppercase font-sans">
                              {text[uiLang].gradeLabel}:
                            </span>
                            <span className={`px-3 py-1 rounded-lg text-sm font-mono font-black ${
                              checkingResults[selectedQuestion.id].grade >= 80
                                ? "bg-emerald-500/15 border border-emerald-500/30 text-emerald-400"
                                : checkingResults[selectedQuestion.id].grade >= 50
                                  ? "bg-amber-500/15 border border-amber-500/30 text-amber-400"
                                  : "bg-rose-500/15 border border-rose-500/30 text-rose-400"
                            }`}>
                              {checkingResults[selectedQuestion.id].grade} / 100
                            </span>
                          </div>

                        </div>

                        {/* General feedback comments */}
                        <div className="p-5 flex flex-col gap-4">
                          
                          <div className="text-slate-300 text-sm italic border-l-4 border-indigo-500 pl-4 py-1 leading-relaxed bg-[#1a1f2e]/60 font-sans rounded-r-md">
                            {checkingResults[selectedQuestion.id].feedbackArm}
                          </div>

                          {/* Specific grammatical corrections list */}
                          {checkingResults[selectedQuestion.id].corrections.length > 0 ? (
                            <div className="flex flex-col gap-3">
                              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-2 font-sans">
                                Հայտնաբերված սխալները:
                              </h4>
                              
                              <div className="flex flex-col gap-2">
                                {checkingResults[selectedQuestion.id].corrections.map((corr, cIdx) => (
                                  <div key={cIdx} className="bg-[#11141e] border border-white/5 rounded-xl p-3.5 text-xs flex flex-col gap-3">
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                                      <div className="bg-red-500/10 border border-red-500/15 text-red-300 p-3 rounded-lg font-mono select-all leading-normal">
                                        <span className="font-bold uppercase text-red-400 text-[10px] block mb-1">[!] Original:</span>
                                        "{corr.original}"
                                      </div>
                                      <div className="bg-emerald-500/10 border border-emerald-500/15 text-emerald-300 p-3 rounded-lg font-mono select-all leading-normal">
                                        <span className="font-bold uppercase text-emerald-400 text-[10px] block mb-1">[✓] Fix:</span>
                                        "{corr.corrected}"
                                      </div>
                                    </div>

                                    <div className="text-slate-300 mt-1 pl-2 border-l-2 border-indigo-500 leading-normal font-sans">
                                      <p className="text-xs">
                                        <strong className="text-indigo-400 text-[10px] uppercase font-bold mr-2 tracking-wider">{text[uiLang].explanation}:</strong>
                                        {corr.explanationArm}
                                      </p>
                                    </div>

                                  </div>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <div className="bg-emerald-500/10 border border-emerald-500/15 text-emerald-300 rounded-xl p-4 text-xs flex items-center gap-2 font-sans">
                              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                              <span>{text[uiLang].noMistakes}</span>
                            </div>
                          )}

                          {/* Refined Improved Native Answer */}
                          <div className="bg-indigo-500/5 border border-indigo-500/15 rounded-2xl p-4.5 mt-2">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-indigo-400" />
                                <span className="text-xs font-bold uppercase tracking-wider text-indigo-300 font-sans">
                                  {text[uiLang].improvedLabel}
                                </span>
                              </div>

                              <button
                                onClick={() => handleCopyText(checkingResults[selectedQuestion.id].improvedAnswer, `imp-${selectedQuestion.id}`)}
                                className={`p-1 px-2.5 rounded-lg text-xxs font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                                  copiedId === `imp-${selectedQuestion.id}`
                                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                                    : "bg-[#1a1f2e] hover:bg-[#282f46] text-indigo-300 border border-white/5"
                                }`}
                              >
                                {copiedId === `imp-${selectedQuestion.id}` ? (
                                  <>
                                    <Check className="w-3 h-3" />
                                    <span>{text[uiLang].copied}</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Պատճենել</span>
                                  </>
                                )}
                              </button>
                            </div>

                            <p className="text-sm font-bold text-indigo-300 pl-1 py-1 italic select-all select-none">
                              {checkingResults[selectedQuestion.id].improvedAnswer}
                            </p>

                            <div className="mt-2 flex items-center gap-2">
                              {audioSupported && (
                                <button
                                  onClick={() => handleSpeak(checkingResults[selectedQuestion.id].improvedAnswer, `imp-voice-${selectedQuestion.id}`)}
                                  className="text-xxs text-slate-400 hover:text-indigo-400 flex items-center gap-1 transition-all cursor-pointer"
                                >
                                  <Volume2 className={`w-3.5 h-3.5 ${isPlayingId === `imp-voice-${selectedQuestion.id}` ? "text-indigo-400 animate-pulse" : ""}`} />
                                  <span>Լսել կատարյալ հնչողությունը</span>
                                </button>
                              )}
                            </div>
                          </div>

                        </div>
                      </motion.div>
                    )}

                  </div>

                </motion.div>
              ) : (
                <div className="bg-[#1a1f2e] border border-white/10 rounded-2xl p-12 text-center text-slate-400 font-sans">
                  Выберите вопрос из билета для начала практики!
                </div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </main>

      {/* Decorative footer footer-note and branding compliance */}
      <footer className="bg-[#0b0e14] border-t border-white/5 mt-12 py-6 text-center text-xs text-slate-500 font-sans">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-mono text-[10px]">
            Conversational Spanish Oral Prep Tool (3D Ticket Exam Standard)
          </p>
          <p className="text-slate-600 text-[10px]">
            Powered by Gemini AI (Aistudio-build Agent) — Flat Directory Model
          </p>
        </div>
      </footer>

    </div>
  );
}
