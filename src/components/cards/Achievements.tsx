import { Trophy, Award } from "lucide-react";

interface AchievementsProps {
  scores: {
    matematika: number;
    bahasaIndonesia: number;
    rataRata: number;
  };
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export function Achievements({ scores }: AchievementsProps) {
  const badges: Badge[] = [];

  // 1. Rata-rata Tinggi (Bintang Kelas / Pelajar Tangguh / Pejuang Ilmu)
  if (scores.rataRata >= 80) {
    badges.push({
      id: "bintang-kelas",
      title: "Bintang Kelas",
      description: "Nilai rata-rata luar biasa di atas 80!",
      icon: "🏆",
      color: "bg-amber-50/80 text-amber-800 border-amber-200/60 shadow-amber-100/30"
    });
  } else if (scores.rataRata >= 60) {
    badges.push({
      id: "pelajar-tangguh",
      title: "Pelajar Tangguh",
      description: "Nilai rata-rata aman dan berhasil tuntas KKM.",
      icon: "🌟",
      color: "bg-emerald-50/80 text-emerald-800 border-emerald-200/60 shadow-emerald-100/30"
    });
  } else {
    badges.push({
      id: "pejuang-ilmu",
      title: "Pejuang Ilmu",
      description: "Terus semangat belajar untuk meraih prestasi tertinggi!",
      icon: "💪",
      color: "bg-blue-50/80 text-blue-800 border-blue-200/60 shadow-blue-100/30"
    });
  }

  // 2. Bahasa Indonesia Tinggi (Bintang Bahasa)
  if (scores.bahasaIndonesia >= 80) {
    badges.push({
      id: "bintang-bahasa",
      title: "Bintang Bahasa",
      description: "Capaian istimewa di mata pelajaran Bahasa Indonesia.",
      icon: "✍️",
      color: "bg-indigo-50/80 text-indigo-800 border-indigo-200/60 shadow-indigo-100/30"
    });
  }

  // 3. Matematika Tinggi (Ahli Logika)
  if (scores.matematika >= 70) {
    badges.push({
      id: "ahli-logika",
      title: "Ahli Logika",
      description: "Ketajaman berpikir logis dan analitis yang sangat tajam.",
      icon: "🧠",
      color: "bg-purple-50/80 text-purple-800 border-purple-200/60 shadow-purple-100/30"
    });
  }

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-[0_12px_40px_rgba(0,69,50,0.06)] border border-gray-100/80 flex flex-col h-full group hover:shadow-[0_16px_50px_rgba(0,69,50,0.1)] transition-shadow duration-300">
      {/* Background decoration */}
      <div className="absolute -top-10 -right-10 text-primary/5 pointer-events-none group-hover:scale-110 transition-transform duration-500">
        <Trophy className="w-32 h-32 rotate-12" strokeWidth={1} />
      </div>

      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/10">
          <Award className="w-5.5 h-5.5 text-primary" />
        </div>
        <div>
          <h3 className="font-heading font-extrabold text-[18px] text-gray-900 tracking-tight">
            Lencana Prestasi
          </h3>
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Achievements</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 relative z-10">
        {badges.map((badge) => (
          <div 
            key={badge.id} 
            className={`flex items-start gap-3.5 p-3.5 rounded-2xl border transition-all duration-300 hover:shadow-md ${badge.color}`}
          >
            <span className="text-2xl filter drop-shadow-sm select-none" role="img" aria-label={badge.title}>
              {badge.icon}
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="font-bold text-[14px] leading-tight">
                {badge.title}
              </span>
              <p className="opacity-90 text-[11px] font-medium leading-relaxed">
                {badge.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
