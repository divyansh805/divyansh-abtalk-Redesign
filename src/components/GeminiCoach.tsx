import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { DashboardData } from '../data/mockDashboard';
import { 
  Sparkles, 
  Bot, 
  Send, 
  ArrowRight, 
  Flame, 
  AlertTriangle, 
  UserCheck, 
  CheckCircle2, 
  Terminal, 
  RefreshCw,
  Zap,
  HelpCircle,
  Lightbulb
} from 'lucide-react';

export type CoachStateMode = 'FIRST_BUILD' | 'RECOVERY' | 'PROFILE_INCOMPLETE' | 'ACTIVE';

interface GeminiCoachProps {
  studentProfile: UserProfile;
  dashData: DashboardData;
  onOpenProfileDrawer?: () => void;
  onStartRecovery?: (dayNumber?: number) => void;
  onOpenTaskModal?: () => void;
  onNavigate?: (route: '/' | '/dashboard' | '/day/3' | '/day/12') => void;
}

interface ChatMessage {
  id: string;
  sender: 'coach' | 'student';
  text: string;
  timestamp: string;
  actions?: { label: string; onClick: () => void }[];
}

export const GeminiCoach: React.FC<GeminiCoachProps> = ({
  studentProfile,
  dashData,
  onOpenProfileDrawer,
  onStartRecovery,
  onOpenTaskModal,
  onNavigate
}) => {
  // Derive primary context state based on student data
  const hasMissedDay = dashData.challengeList.some(c => c.status === 'missed');
  const isFirstDay = dashData.challenge.completedDaysCount === 0 && dashData.challenge.streakDays === 0;
  const isProfileIncomplete = !studentProfile.college || !studentProfile.track || !studentProfile.githubHandle;

  // Determine derived natural state
  const derivedDefaultState = (): CoachStateMode => {
    if (hasMissedDay) return 'RECOVERY';
    if (isFirstDay) return 'FIRST_BUILD';
    if (isProfileIncomplete) return 'PROFILE_INCOMPLETE';
    return 'ACTIVE';
  };

  // State override for interactive preview testing
  const [coachState, setCoachState] = useState<CoachStateMode>(derivedDefaultState());
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [todayGoal, setTodayGoal] = useState<string | null>(null);

  // Sync derived state when data changes
  useEffect(() => {
    setCoachState(derivedDefaultState());
  }, [dashData.challenge.completedDaysCount, dashData.challenge.streakDays, studentProfile]);

  // Set initial greeting whenever coachState changes
  useEffect(() => {
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (coachState === 'FIRST_BUILD') {
      setMessages([
        {
          id: 'msg-1',
          sender: 'coach',
          text: "Welcome to Day 1! Let's set a realistic goal for today to lock in your very first streak flame.",
          timestamp: timeNow
        }
      ]);
    } else if (coachState === 'RECOVERY') {
      setMessages([
        {
          id: 'msg-1',
          sender: 'coach',
          text: "Hey, it happens! Don't let one missed day break your momentum. Let's complete a quick 5-minute task right now to get back on track.",
          timestamp: timeNow
        }
      ]);
    } else if (coachState === 'PROFILE_INCOMPLETE') {
      setMessages([
        {
          id: 'msg-1',
          sender: 'coach',
          text: "Your profile is looking a bit blank. Let's add your core learning goals so I can tailor your streak reminders perfectly!",
          timestamp: timeNow
        }
      ]);
    } else {
      setMessages([
        {
          id: 'msg-1',
          sender: 'coach',
          text: `Ready to build Day ${dashData.challenge.currentDay}! Let's make today's build count and ship your daily proof on GitHub & LinkedIn.`,
          timestamp: timeNow
        }
      ]);
    }
  }, [coachState, dashData.challenge.currentDay]);

  // Handle Quick Action Trigger
  const handleQuickAction = (actionLabel: string) => {
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Add student query
    const studentMsg: ChatMessage = {
      id: `std-${Date.now()}`,
      sender: 'student',
      text: actionLabel,
      timestamp: timeNow
    };

    setMessages(prev => [...prev, studentMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      let coachReply = "";

      if (actionLabel.includes("SET TODAY'S GOAL") || actionLabel.includes("SET LEARNING GOALS")) {
        const goalText = "Goal set: Build Day 1 environment & commit clean starter repository code!";
        setTodayGoal(goalText);
        coachReply = `🎯 Goal Locked In!\n\n"${goalText}"\n\nNext step: Open Day 1 Briefing and create your first GitHub repository. I'm right here if you hit any setup errors!`;
      } else if (actionLabel.includes("EXPLAIN TODAY'S TASK")) {
        coachReply = `📘 Day ${dashData.todayMission.day} Mission Briefing:\n\nTitle: ${dashData.todayMission.title}\nDifficulty: ${dashData.todayMission.difficulty.toUpperCase()}\nEstimated Time: ${dashData.todayMission.estimatedMinutes} mins\n\nKey Deliverables:\n• ${dashData.todayMission.keyDeliverables.join('\n• ')}\n\nClick "START DAY 1 →" on your dashboard to submit your proof when ready!`;
      } else if (actionLabel.includes("START 5-MIN RECOVERY") || actionLabel.includes("PLAN MY RECOVERY")) {
        coachReply = "⚡ 5-Minute Recovery Protocol:\n1. Open your missed challenge day.\n2. Add the requested feature or component.\n3. Make a recovery commit titled 'fix: recover day build'.\n4. Submit the URL to restore momentum!\n\nNeed help getting started?";
        if (onStartRecovery) onStartRecovery();
      } else if (actionLabel.includes("COMPLETE PROFILE")) {
        coachReply = "Opening your Student Profile setup now. Tell me your university, target track, and GitHub handle so I can personalize your daily coaching guidance!";
        if (onOpenProfileDrawer) onOpenProfileDrawer();
      } else if (actionLabel.includes("I'M STUCK") || actionLabel.includes("HELP ME DEBUG")) {
        coachReply = "No worries! Here is a 3-step debugging framework:\n1. Check your browser console or terminal logs for exact error message.\n2. Verify all package imports & file paths.\n3. Test the minimal reproducible code in isolation.\n\nType your error message below and I'll analyze it for you!";
      } else if (actionLabel.includes("REVIEW MY APPROACH") || actionLabel.includes("HELP ME SHIP")) {
        coachReply = "To ensure 100% verification for today's build:\n• Make sure your GitHub repo is set to Public.\n• Commit message should clearly reference today's challenge.\n• Your LinkedIn post should share 2 key learnings and tag #ABTalks60Days.\n\nYou're almost there!";
      } else {
        coachReply = `Great focus! I'm tracking your Day ${dashData.challenge.currentDay} progress. Keep your build simple, commit early, and ship clean proof!`;
      }

      setMessages(prev => [
        ...prev,
        {
          id: `coach-${Date.now()}`,
          sender: 'coach',
          text: coachReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 600);
  };

  // Handle custom question submit
  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;

    const queryText = inputQuery.trim();
    setInputQuery('');

    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [
      ...prev,
      {
        id: `std-${Date.now()}`,
        sender: 'student',
        text: queryText,
        timestamp: timeNow
      }
    ]);

    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      let response = `As your ABTalks Gemini Coach: Focus on small, incremental commits for Day ${dashData.challenge.currentDay}. Make sure your code is well-structured, test locally at 390px mobile viewport, and verify your GitHub commit link before submitting.`;

      if (queryText.toLowerCase().includes('github') || queryText.toLowerCase().includes('commit')) {
        response = "To record your GitHub proof: Push your code to a public GitHub repo, copy the exact commit hash link (e.g., github.com/user/repo/commit/12345), and paste it into the submission box on your dashboard.";
      } else if (queryText.toLowerCase().includes('linkedin') || queryText.toLowerCase().includes('post')) {
        response = "For your LinkedIn post: Share a quick 2-3 sentence insight about what you built today, include a screenshot or code snippet, and link back to your repo. It builds your public developer brand!";
      } else if (queryText.toLowerCase().includes('streak') || queryText.toLowerCase().includes('missed')) {
        response = "Consistency is the key to mastering code in 60 days. If you miss a day, use the Recovery Portal to submit your late proof. Never quit—momentum is built daily!";
      }

      setMessages(prev => [
        ...prev,
        {
          id: `coach-${Date.now()}`,
          sender: 'coach',
          text: response,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 700);
  };

  return (
    <div className="bg-[#0D1117] border border-[#202936] rounded-2xl p-4 sm:p-5 shadow-2xl space-y-4 font-mono transition-all">
      
      {/* Top Header & State Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#202936]">
        
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#65F58A]/10 border border-[#65F58A]/40 text-[#65F58A] flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-[#F5F7FA] tracking-wide">
                GEMINI AI COACH
              </span>
              <span className="text-[10px] text-[#8B95A5]">
                {coachState === 'FIRST_BUILD' && '// DAY 01 / 60'}
                {coachState === 'RECOVERY' && '// RECOVERY MODE'}
                {coachState === 'PROFILE_INCOMPLETE' && '// PERSONALIZE YOUR COACH'}
                {coachState === 'ACTIVE' && '// DAILY COACH'}
              </span>
            </div>
            
            {/* Status Tag */}
            <div className="flex items-center gap-1.5 mt-0.5 text-[10px] font-bold">
              {coachState === 'FIRST_BUILD' && (
                <span className="text-[#65F58A] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#65F58A] animate-ping"></span>
                  ● FIRST BUILD
                </span>
              )}
              {coachState === 'RECOVERY' && (
                <span className="text-[#FFCC66] flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3 text-[#FFCC66]" />
                  ● MOMENTUM CHECK
                </span>
              )}
              {coachState === 'PROFILE_INCOMPLETE' && (
                <span className="text-[#38BDF8] flex items-center gap-1">
                  <UserCheck className="w-3 h-3 text-[#38BDF8]" />
                  ● PROFILE INCOMPLETE
                </span>
              )}
              {coachState === 'ACTIVE' && (
                <span className="text-[#65F58A] flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-[#65F58A]" />
                  ● READY TO BUILD
                </span>
              )}
            </div>
          </div>
        </div>

        {/* State Toggle Selector for Demonstration & Context Override */}
        <div className="flex items-center gap-1 bg-[#121821] border border-[#202936] p-1 rounded-xl text-[10px] font-bold overflow-x-auto max-w-full">
          <span className="text-[#5E6877] px-1.5 hidden md:inline">MODE:</span>
          <button
            onClick={() => setCoachState('FIRST_BUILD')}
            className={`px-2 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              coachState === 'FIRST_BUILD'
                ? 'bg-[#65F58A] text-[#07090D]'
                : 'text-[#8B95A5] hover:text-[#F5F7FA]'
            }`}
          >
            FIRST BUILD
          </button>

          <button
            onClick={() => setCoachState('RECOVERY')}
            className={`px-2 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              coachState === 'RECOVERY'
                ? 'bg-[#FFCC66] text-[#07090D]'
                : 'text-[#8B95A5] hover:text-[#F5F7FA]'
            }`}
          >
            RECOVERY
          </button>

          <button
            onClick={() => setCoachState('PROFILE_INCOMPLETE')}
            className={`px-2 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              coachState === 'PROFILE_INCOMPLETE'
                ? 'bg-[#38BDF8] text-[#07090D]'
                : 'text-[#8B95A5] hover:text-[#F5F7FA]'
            }`}
          >
            PROFILE
          </button>

          <button
            onClick={() => setCoachState('ACTIVE')}
            className={`px-2 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              coachState === 'ACTIVE'
                ? 'bg-[#65F58A] text-[#07090D]'
                : 'text-[#8B95A5] hover:text-[#F5F7FA]'
            }`}
          >
            READY
          </button>
        </div>

      </div>

      {/* Goal Banner if Set */}
      {todayGoal && (
        <div className="p-2.5 rounded-xl bg-[#65F58A]/10 border border-[#65F58A]/30 flex items-center justify-between text-xs text-[#65F58A]">
          <div className="flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-[#65F58A] shrink-0" />
            <span className="font-bold line-clamp-1">{todayGoal}</span>
          </div>
          <button 
            onClick={() => setTodayGoal(null)}
            className="text-[10px] text-[#8B95A5] hover:text-white underline cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}

      {/* Primary Conversation Stream */}
      <div className="space-y-3 max-h-56 overflow-y-auto p-1 pr-2 rounded-xl bg-[#07090D]/60 border border-[#202936]/60">
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={`flex flex-col space-y-1 ${msg.sender === 'student' ? 'items-end' : 'items-start'}`}
          >
            <div className="flex items-center gap-1.5 text-[9px] text-[#5E6877] font-bold">
              <span>{msg.sender === 'coach' ? 'GEMINI COACH' : 'YOU'}</span>
              <span>•</span>
              <span>{msg.timestamp}</span>
            </div>

            <div 
              className={`p-3 rounded-xl max-w-[92%] sm:max-w-[85%] text-xs font-sans whitespace-pre-wrap leading-relaxed ${
                msg.sender === 'student'
                  ? 'bg-[#121821] border border-[#38BDF8]/40 text-[#F5F7FA] font-mono'
                  : coachState === 'RECOVERY'
                  ? 'bg-[#121821] border border-[#FFCC66]/40 text-[#F5F7FA]'
                  : coachState === 'PROFILE_INCOMPLETE'
                  ? 'bg-[#121821] border border-[#38BDF8]/40 text-[#F5F7FA]'
                  : 'bg-[#121821] border border-[#65F58A]/30 text-[#F5F7FA]'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 p-2 text-xs text-[#65F58A] font-mono">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#65F58A]" />
            <span>Gemini AI Coach is thinking...</span>
          </div>
        )}
      </div>

      {/* Context-Aware Quick Action Buttons Grid */}
      <div className="space-y-2 pt-1">
        <div className="text-[10px] text-[#5E6877] font-bold uppercase tracking-wider flex items-center justify-between">
          <span>RECOMMENDED ACTIONS</span>
          <span className="text-[#65F58A]">CONTEXT-AWARE</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-bold">
          
          {/* STATE 1: FIRST BUILD ACTIONS */}
          {coachState === 'FIRST_BUILD' && (
            <>
              <button
                onClick={() => handleQuickAction("SET TODAY'S GOAL")}
                className="p-2.5 rounded-xl bg-[#121821] border border-[#65F58A]/40 hover:border-[#65F58A] text-[#65F58A] transition-all text-left flex items-center justify-between cursor-pointer group"
              >
                <span>[ SET TODAY'S GOAL → ]</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => handleQuickAction("EXPLAIN TODAY'S TASK")}
                className="p-2.5 rounded-xl bg-[#121821] border border-[#202936] hover:border-[#38BDF8] text-[#F5F7FA] hover:text-[#38BDF8] transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>[ EXPLAIN TODAY'S TASK ]</span>
                <Terminal className="w-3.5 h-3.5 text-[#8B95A5]" />
              </button>

              <button
                onClick={() => handleQuickAction("PLAN MY DAY")}
                className="p-2.5 rounded-xl bg-[#121821] border border-[#202936] hover:border-[#38BDF8] text-[#F5F7FA] hover:text-[#38BDF8] transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>[ PLAN MY DAY ]</span>
                <Lightbulb className="w-3.5 h-3.5 text-[#8B95A5]" />
              </button>

              <button
                onClick={() => handleQuickAction("COMPLETE PROFILE")}
                className="p-2.5 rounded-xl bg-[#121821] border border-[#38BDF8]/40 hover:border-[#38BDF8] text-[#38BDF8] transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>[ COMPLETE PROFILE → ]</span>
                <UserCheck className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          {/* STATE 2: RECOVERY ACTIONS */}
          {coachState === 'RECOVERY' && (
            <>
              <button
                onClick={() => handleQuickAction("START 5-MIN RECOVERY")}
                className="p-2.5 rounded-xl bg-[#121821] border border-[#FFCC66]/50 hover:border-[#FFCC66] text-[#FFCC66] transition-all text-left flex items-center justify-between cursor-pointer group"
              >
                <span>[ START 5-MIN RECOVERY → ]</span>
                <Zap className="w-3.5 h-3.5 text-[#FFCC66]" />
              </button>

              <button
                onClick={() => handleQuickAction("PLAN MY RECOVERY")}
                className="p-2.5 rounded-xl bg-[#121821] border border-[#202936] hover:border-[#FFCC66] text-[#F5F7FA] hover:text-[#FFCC66] transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>[ PLAN MY RECOVERY ]</span>
                <RefreshCw className="w-3.5 h-3.5 text-[#8B95A5]" />
              </button>

              <button
                onClick={() => handleQuickAction("I'M STUCK")}
                className="p-2.5 rounded-xl bg-[#121821] border border-[#202936] hover:border-[#FF6B6B] text-[#F5F7FA] hover:text-[#FF6B6B] transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>[ I'M STUCK ]</span>
                <HelpCircle className="w-3.5 h-3.5 text-[#8B95A5]" />
              </button>

              <button
                onClick={() => handleQuickAction("EXPLAIN TODAY'S TASK")}
                className="p-2.5 rounded-xl bg-[#121821] border border-[#202936] hover:border-[#38BDF8] text-[#F5F7FA] hover:text-[#38BDF8] transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>[ EXPLAIN TODAY'S TASK ]</span>
                <Terminal className="w-3.5 h-3.5 text-[#8B95A5]" />
              </button>
            </>
          )}

          {/* STATE 3: PROFILE SETUP ACTIONS */}
          {coachState === 'PROFILE_INCOMPLETE' && (
            <>
              <button
                onClick={() => {
                  handleQuickAction("COMPLETE PROFILE");
                }}
                className="p-2.5 rounded-xl bg-[#121821] border border-[#38BDF8]/50 hover:border-[#38BDF8] text-[#38BDF8] transition-all text-left flex items-center justify-between cursor-pointer group"
              >
                <span>[ COMPLETE PROFILE → ]</span>
                <UserCheck className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => handleQuickAction("SET LEARNING GOALS")}
                className="p-2.5 rounded-xl bg-[#121821] border border-[#202936] hover:border-[#65F58A] text-[#F5F7FA] hover:text-[#65F58A] transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>[ SET LEARNING GOALS ]</span>
                <Zap className="w-3.5 h-3.5 text-[#8B95A5]" />
              </button>

              <button
                onClick={() => handleQuickAction("EXPLAIN TODAY'S TASK")}
                className="p-2.5 rounded-xl bg-[#121821] border border-[#202936] hover:border-[#38BDF8] text-[#F5F7FA] hover:text-[#38BDF8] transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>[ EXPLAIN TODAY'S TASK ]</span>
                <Terminal className="w-3.5 h-3.5 text-[#8B95A5]" />
              </button>

              <button
                onClick={() => handleQuickAction("PLAN MY DAY")}
                className="p-2.5 rounded-xl bg-[#121821] border border-[#202936] hover:border-[#38BDF8] text-[#F5F7FA] hover:text-[#38BDF8] transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>[ PLAN MY DAY ]</span>
                <Lightbulb className="w-3.5 h-3.5 text-[#8B95A5]" />
              </button>
            </>
          )}

          {/* STATE 4: NORMAL ACTIVE STUDENT ACTIONS */}
          {coachState === 'ACTIVE' && (
            <>
              <button
                onClick={() => handleQuickAction("EXPLAIN TODAY'S TASK")}
                className="p-2.5 rounded-xl bg-[#121821] border border-[#202936] hover:border-[#65F58A] text-[#F5F7FA] hover:text-[#65F58A] transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>[ EXPLAIN TODAY'S TASK ]</span>
                <Terminal className="w-3.5 h-3.5 text-[#65F58A]" />
              </button>

              <button
                onClick={() => handleQuickAction("HELP ME DEBUG")}
                className="p-2.5 rounded-xl bg-[#121821] border border-[#202936] hover:border-[#38BDF8] text-[#F5F7FA] hover:text-[#38BDF8] transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>[ HELP ME DEBUG ]</span>
                <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
              </button>

              <button
                onClick={() => handleQuickAction("REVIEW MY APPROACH")}
                className="p-2.5 rounded-xl bg-[#121821] border border-[#202936] hover:border-[#65F58A] text-[#F5F7FA] hover:text-[#65F58A] transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>[ REVIEW MY APPROACH ]</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8B95A5]" />
              </button>

              <button
                onClick={() => handleQuickAction("HELP ME SHIP")}
                className="p-2.5 rounded-xl bg-[#121821] border border-[#65F58A]/40 hover:border-[#65F58A] text-[#65F58A] transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>[ HELP ME SHIP ]</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          )}

        </div>
      </div>

      {/* Input Box to ask Gemini Coach directly */}
      <form onSubmit={handleCustomSubmit} className="pt-2 flex items-center gap-2">
        <input
          type="text"
          placeholder="Ask Gemini Coach about today's challenge..."
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#07090D] border border-[#202936] text-xs text-[#F5F7FA] placeholder-[#5E6877] focus:outline-none focus:border-[#65F58A]"
        />
        <button
          type="submit"
          disabled={!inputQuery.trim()}
          className="px-4 py-2.5 rounded-xl bg-[#65F58A] text-[#07090D] font-mono font-bold text-xs hover:bg-[#65F58A]/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center gap-1 shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
          <span className="hidden xs:inline">ASK</span>
        </button>
      </form>

    </div>
  );
};
