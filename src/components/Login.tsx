import { useState } from "react";
import { Hexagon, Lock, LogIn, Star, User, AlertCircle } from "lucide-react";
import { motion } from "motion/react";
import students from "../data/students.json";
import { Student } from "../App";
import logoUrl from "../logo-al-irsyad.png";

interface LoginProps {
  onLogin: (student: Student) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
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
    <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8 md:py-16 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/[0.03] rounded-full blur-[100px] pointer-events-none"></div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="w-full flex flex-col items-center z-10"
      >
        {/* Logo */}
        <motion.div variants={item} className="w-24 h-24 bg-white rounded-3xl shadow-[0_4px_20px_rgba(0,69,50,0.08)] border border-gray-100 flex items-center justify-center mb-8 rotate-3 hover:rotate-0 transition-transform duration-300 p-4">
          <img src={logoUrl} alt="MI Al Irsyad Logo" className="w-full h-full object-contain" />
        </motion.div>

        {/* Headings */}
        <motion.div variants={item} className="text-center mb-6">
          <h1 className="font-heading font-extrabold text-3xl md:text-5xl text-primary mb-3 tracking-tight">
            Pengumuman Hasil Ujian TKA
          </h1>
          <h2 className="font-heading font-bold text-lg md:text-xl text-primary/80">
            MI Al Irsyad Al Islamiyyah Kota Madiun
          </h2>
        </motion.div>

        {/* Badge */}
        <motion.div variants={item} className="bg-secondary-container/30 border border-secondary/20 rounded-full px-5 py-2 flex items-center gap-2 mb-8 shadow-sm backdrop-blur-sm">
          <Star className="w-4 h-4 text-secondary fill-secondary" />
          <span className="text-sm font-bold text-secondary">
            Menjulang Tinggi, Mengukir Prestasi
          </span>
        </motion.div>

        {/* Description */}
        <motion.p variants={item} className="text-center text-gray-600 font-medium max-w-[540px] mb-12 text-[15px] leading-relaxed">
          Silakan masukkan Username dan Password Anda pada kolom di bawah ini
          untuk melihat hasil evaluasi TKA. Semoga Allah memberikan hasil yang
          terbaik bagi ananda sekalian.
        </motion.p>

        {/* Login Card */}
        <motion.div variants={item} className="w-full max-w-[420px] bg-white rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-[0_20px_60px_rgba(0,69,50,0.06)] border border-gray-100">
          {/* Top accent border */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary to-secondary"></div>

          {/* Decorative background shape inside card */}
          <div className="absolute -top-12 -right-12 text-primary/5 pointer-events-none">
             <Hexagon className="w-48 h-48 rotate-12" strokeWidth={1} />
          </div>

          <form
            className="relative z-10 flex flex-col gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              setError(null);
              const trimmedUsername = username.trim();
              const trimmedPassword = password.trim();

              const foundStudent = students.find(
                (s) => s.username === trimmedUsername && s.password === trimmedPassword
              );

              if (foundStudent) {
                onLogin(foundStudent as Student);
              } else {
                setError("Username atau Password salah. Silakan periksa kembali.");
              }
            }}
          >
            <div className="flex flex-col gap-2">
              <label className="text-[13px] font-bold text-primary uppercase tracking-wider">
                Username
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="w-5 h-5 text-gray-400 group-focus-within:text-primary transition-colors" strokeWidth={2} />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan Username"
                  className="w-full pl-[46px] pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-semibold text-gray-800 placeholder:text-gray-400 placeholder:font-medium"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[13px] font-bold text-primary uppercase tracking-wider">
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-gray-400 group-focus-within:text-primary transition-colors" strokeWidth={2} />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-[46px] pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-semibold text-gray-800 placeholder:text-gray-400 placeholder:tracking-widest"
                  required
                />
              </div>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 border border-red-100 text-red-700 p-4 rounded-xl flex items-start gap-3 text-sm font-semibold shadow-sm"
              >
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span>{error}</span>
              </motion.div>
            )}

            <button
              type="submit"
              className="w-full mt-2 bg-primary hover:bg-primary-container active:scale-[0.98] text-white py-4 rounded-xl flex items-center justify-center gap-2 text-[15px] font-bold transition-all shadow-[0_4px_12px_rgba(0,69,50,0.15)] hover:shadow-[0_8px_20px_rgba(0,69,50,0.25)] hover:-translate-y-0.5 group"
            >
              <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <span>Login & Lihat Hasil</span>
            </button>
          </form>
        </motion.div>
      </motion.div>
    </main>
  );
}
