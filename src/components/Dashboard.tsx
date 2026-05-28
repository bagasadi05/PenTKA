import { useState, useEffect } from "react";
import { ExamResults } from "./cards/ExamResults";
import { Motivation } from "./cards/Motivation";
import { AverageScore } from "./cards/AverageScore";
import { Achievements } from "./cards/Achievements";
import { motion, AnimatePresence } from "motion/react";
import { Eye, Sparkles, ScrollText } from "lucide-react";
import { Student } from "../App";
import confetti from "canvas-confetti";

interface DashboardProps {
  student: Student;
}

// Audio synthesizer utilities using browser Web Audio API
const playBeep = (freq = 440, duration = 0.15) => {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    
    gain.gain.setValueAtTime(0.35, ctx.currentTime); // Increased volume from 0.08 to 0.35
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    console.error("Audio error:", e);
  }
};

const playCelebrationChime = () => {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const now = ctx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5 (Ascending Arpeggio Chord)
    
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.12);
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.45, now + idx * 0.12 + 0.05); // Increased volume from 0.12 to 0.45
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.45);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + 0.5);
    });
  } catch (e) {
    console.error("Audio error:", e);
  }
};

export function Dashboard({ student }: DashboardProps) {
  const [stage, setStage] = useState<'locked' | 'counting' | 'revealed'>('locked');
  const [count, setCount] = useState(5); // Increased to 5 seconds

  useEffect(() => {
    if (stage === 'counting') {
      if (count > 0) {
        // Play beep sound with rising pitch as count gets closer to 0
        const beepFreq = 580 - count * 40; // 5 -> 380Hz, 4 -> 420Hz, 3 -> 460Hz, 2 -> 500Hz, 1 -> 540Hz
        playBeep(beepFreq, 0.15);

        const timer = setTimeout(() => setCount(count - 1), 1000);
        return () => clearTimeout(timer);
      } else {
        // Play final celebration sound when reveal happens
        playCelebrationChime();
        const timer = setTimeout(() => setStage('revealed'), 800);
        return () => clearTimeout(timer);
      }
    }
  }, [stage, count]);

  useEffect(() => {
    if (stage === 'revealed') {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

      const randomInRange = (min: number, max: number) => {
        return Math.random() * (max - min) + min;
      };

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [stage]);

  const handleReveal = () => {
    setCount(5);
    setStage('counting');
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
  };

  return (
    <motion.main 
      variants={container}
      initial="hidden"
      animate="show"
      className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-12 relative"
    >
      {/* Greeting */}
      <motion.div variants={item} className="mb-8 md:mb-10 lg:pl-2">
        <h1 className="font-heading font-extrabold text-3xl md:text-4xl text-primary mb-2 tracking-tight">
          Assalamu'alaikum, {student.name}
        </h1>
        <p className="text-gray-600 text-[16px] font-medium">
          Selamat datang di Portal Siswa MI Al Irsyad.
        </p>
      </motion.div>

      {/* Main Content Area */}
      <div className="relative min-h-[400px]">
        {/* The Grid, blurred if not revealed */}
        <div 
          className={`grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 transition-all duration-1000 ${
            stage !== 'revealed' ? 'blur-[12px] opacity-40 select-none grayscale-[30%] pointer-events-none' : ''
          }`}
        >
          <motion.div variants={item} className="lg:col-span-2 flex flex-col h-full">
            <ExamResults scores={student.scores} />
          </motion.div>
          
          <div className="flex flex-col gap-6 md:gap-8">
            <motion.div variants={item}>
              <Achievements scores={student.scores} />
            </motion.div>
            <motion.div variants={item}>
              <AverageScore score={student.scores.rataRata} />
            </motion.div>
            <motion.div variants={item}>
              <Motivation />
            </motion.div>
          </div>
        </div>

        {/* Overlay */}
        <AnimatePresence>
          {stage !== 'revealed' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 z-20 flex items-center justify-center -mt-10"
            >
               <AnimatePresence mode="wait">
                 {stage === 'locked' && (
                    <motion.div 
                      key="locked"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20, scale: 0.9 }}
                      transition={{ duration: 0.4 }}
                      className="bg-white/90 backdrop-blur-3xl p-10 md:p-12 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,69,50,0.15)] flex flex-col items-center border border-white max-w-[420px] text-center"
                    >
                       <div className="w-20 h-20 bg-primary/10 rounded-[20px] flex items-center justify-center mb-6 shadow-sm border border-primary/10">
                          <ScrollText className="w-10 h-10 text-primary" />
                       </div>
                       <h3 className="font-heading font-extrabold text-[26px] text-gray-900 mb-3 tracking-tight">
                         Hasil Ujian Anda
                       </h3>
                       <p className="text-gray-500 font-medium mb-8 leading-relaxed text-[15px]">
                         Hasil evaluasi TKA telah siap. Persiapkan diri dengan bacaan basmalah sebelum melihat hasil.
                       </p>
                       <button 
                         onClick={handleReveal}
                         className="bg-primary hover:bg-primary-container active:scale-95 text-white px-8 py-4.5 rounded-2xl flex items-center justify-center gap-3 text-[16px] font-bold transition-all shadow-[0_8px_20px_rgba(0,69,50,0.2)] hover:shadow-[0_12px_25px_rgba(0,69,50,0.3)] group w-full"
                       >
                         <Eye className="w-5 h-5 group-hover:scale-110 transition-transform" />
                         <span>Lihat Nilai</span>
                       </button>
                    </motion.div>
                 )}
                 {stage === 'counting' && (
                    <motion.div 
                      key="counting" 
                      className="flex flex-col items-center"
                    >
                      <motion.div 
                        key={count}
                        initial={{ opacity: 0, scale: 0.2 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 2 }}
                        transition={{ duration: 0.5, type: "spring", bounce: 0.5 }}
                        className="text-[12rem] md:text-[14rem] font-heading font-extrabold text-primary leading-none flex items-center justify-center"
                        style={{ textShadow: '0 20px 60px rgba(0,69,50,0.25)' }}
                      >
                        {count > 0 ? count : <Sparkles className="w-32 h-32 md:w-48 md:h-48 text-secondary" />}
                      </motion.div>
                    </motion.div>
                 )}
               </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.main>
  );
}
