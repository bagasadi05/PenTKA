import { BookOpen, Calculator } from "lucide-react";

interface ExamResultsProps {
  scores: {
    matematika: number;
    keteranganMatematika: string;
    bahasaIndonesia: number;
    keteranganBahasaIndonesia: string;
    rataRata: number;
  };
}

function getStatusColor(status: string) {
  const s = status.toLowerCase();
  if (s.includes("baik") || s.includes("istimewa")) {
    return "text-emerald-700 bg-emerald-50/80 border border-emerald-100/50";
  }
  if (s.includes("memadai") || s.includes("cukup")) {
    return "text-blue-700 bg-blue-50/80 border border-blue-100/50";
  }
  return "text-red-700 bg-red-50/80 border border-red-100/50";
}

export function ExamResults({ scores }: ExamResultsProps) {
  const results = [
    {
      subject: "Matematika",
      score: scores.matematika,
      status: scores.keteranganMatematika,
      statusColor: getStatusColor(scores.keteranganMatematika),
      icon: <Calculator className="w-5 h-5 text-yellow-600" />,
      iconBg: "bg-yellow-50 border border-yellow-100/50",
    },
    {
      subject: "Bahasa Indonesia",
      score: scores.bahasaIndonesia,
      status: scores.keteranganBahasaIndonesia,
      statusColor: getStatusColor(scores.keteranganBahasaIndonesia),
      icon: <BookOpen className="w-5 h-5 text-green-600" />,
      iconBg: "bg-green-50 border border-green-100/50",
    },
  ];

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-[0_12px_40px_rgba(0,69,50,0.06)] border border-gray-100/80 flex flex-col pt-10 h-full">
      {/* Top accent border */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary to-secondary"></div>
      
      <div className="flex flex-row justify-between items-start mb-8">
        <div>
          <h2 className="font-heading font-extrabold text-2xl text-gray-900 mb-1.5 tracking-tight">
            Hasil Ujian TKA
          </h2>
          <p className="text-gray-500 text-[15px] font-medium">Tahun Ajaran 2025/2026</p>
        </div>
      </div>

      <div className="w-full mt-2">
        <div className="grid grid-cols-12 gap-4 pb-4 border-b border-gray-100 text-[13px] font-bold text-gray-400 uppercase tracking-widest px-2">
          <div className="col-span-6 md:col-span-8">Mata Pelajaran</div>
          <div className="col-span-3 md:col-span-2 text-center">Nilai</div>
          <div className="col-span-3 md:col-span-2 text-center md:text-left">Keterangan</div>
        </div>

        <div className="flex flex-col gap-2 mt-4">
          {results.map((item, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-4 py-4 items-center rounded-2xl px-2 hover:bg-gray-50/80 transition-colors group">
              <div className="col-span-6 md:col-span-8 flex items-center gap-4">
                <div className={`p-3 rounded-[14px] shadow-sm ${item.iconBg}`}>
                  {item.icon}
                </div>
                <span className="font-bold text-[15px] text-gray-800 group-hover:text-primary transition-colors">{item.subject}</span>
              </div>
              <div className="col-span-3 md:col-span-2 text-center font-extrabold text-[16px]">
                {/* Normally coloring would be dynamic based on score, hardcoded to match design */}
                <span className={item.score < 60 ? 'text-error-text' : 'text-gray-700'}>
                  {item.score.toFixed(2)}
                </span>
              </div>
              <div className="col-span-3 md:col-span-2 flex justify-center md:justify-start">
                <span className={`px-4 py-1.5 rounded-full text-[13px] font-bold ${item.statusColor}`}>
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
