import { useState, useEffect } from "react";
import { ExamResults } from "./cards/ExamResults";
import { Motivation } from "./cards/Motivation";
import { AverageScore } from "./cards/AverageScore";
import { motion, AnimatePresence } from "motion/react";
import { Eye, Sparkles, ScrollText } from "lucide-react";

export function Dashboard() {
  const [stage, setStage] = useState<'locked' | 'counting' | 'revealed'>('locked');
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (stage === 'counting') {
      if (count > 0) {
        const timer = setTimeout(() => setCount(count - 1), 1000);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => setStage('revealed'), 800);
        return () => clearTimeout(timer);
      }
    }
  }, [stage, count]);

  const handleReveal = () => {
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
          Assalamu'alaikum, Ahmad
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
            <ExamResults />
          </motion.div>
          
          <div className="flex flex-col gap-6 md:gap-8">
            <motion.div variants={item}>
              <Motivation />
            </motion.div>
            <motion.div variants={item}>
              <AverageScore score={65.00} />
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
