import { Lightbulb, Quote } from "lucide-react";

export function Motivation() {
  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-[0_12px_40px_rgba(0,69,50,0.06)] border border-gray-100/80 min-h-[160px] flex flex-col justify-center h-full group">
      {/* Background Quote Icon */}
      <Quote className="absolute -top-6 -right-6 w-40 h-40 text-gray-50 opacity-60 rotate-12 group-hover:rotate-6 group-hover:scale-110 transition-transform duration-500" strokeWidth={1} />
      
      <div className="relative z-10 flex flex-col gap-5">
        <div className="w-12 h-12 rounded-[14px] bg-yellow-50 flex items-center justify-center shadow-sm border border-yellow-100/50">
          <Lightbulb className="w-6 h-6 text-yellow-500" />
        </div>
        <p className="text-gray-700 font-medium italic text-[16px] md:text-[17px] leading-relaxed">
          "Tetap semangat, terus belajar, dan jangan menyerah untuk hasil yang lebih baik."
        </p>
      </div>
    </div>
  );
}
