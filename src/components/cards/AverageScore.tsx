import { Target } from "lucide-react";

interface AverageScoreProps {
  score: number;
}

export function AverageScore({ score }: AverageScoreProps) {
  return (
    <div className="bg-primary rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-[0_12px_40px_rgba(0,69,50,0.15)] flex items-center justify-between group h-full hover:shadow-[0_16px_50px_rgba(0,69,50,0.25)] transition-shadow duration-300">
      <div className="flex flex-col gap-1.5 z-10 w-full">
        <div className="flex justify-between items-center w-full">
          <span className="text-white/80 font-bold text-[13px] uppercase tracking-wider">
            Nilai Rata-Rata TKA
          </span>
          <div className="w-12 h-12 rounded-[14px] bg-white/10 flex items-center justify-center z-10 backdrop-blur-md shadow-sm border border-white/10 group-hover:bg-white/20 transition-colors">
            <Target className="w-6 h-6 text-white" />
          </div>
        </div>
        <div className="flex items-end gap-3 mt-2">
          <span className="font-heading font-extrabold text-5xl text-white tracking-tight">
            {score.toFixed(2)}
          </span>
        </div>
      </div>
      
      {/* Decorative background circle */}
      <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white/5 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-500"></div>
      <div className="absolute -left-12 -top-12 w-32 h-32 bg-secondary-container/10 rounded-full blur-xl group-hover:scale-110 transition-transform duration-500"></div>
    </div>
  );
}
