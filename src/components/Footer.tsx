export function Footer() {
  return (
    <footer className="bg-surface mt-auto relative pt-8 pb-12">
      {/* Top thick accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#fed65b]"></div>
      
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center">
        <h3 className="font-heading font-bold text-[22px] text-primary mb-3">
          MI Al Irsyad
        </h3>
        <p className="text-gray-500 text-[14px] font-medium mb-6 text-center max-w-sm leading-relaxed">
          © 2024 MI Al Irsyad Al Islamiyyah Kota Madiun. Mendidik dengan Hati, Membangun Generasi Islami.
        </p>
        <div className="flex gap-6 text-[13px] text-gray-500 font-bold">
          <a href="#" className="hover:text-primary underline decoration-gray-300 hover:decoration-primary underline-offset-4 transition-all">
            Kebijakan Privasi
          </a>
          <a href="#" className="hover:text-primary underline decoration-gray-300 hover:decoration-primary underline-offset-4 transition-all">
            Syarat Ketentuan
          </a>
          <a href="#" className="hover:text-primary underline decoration-gray-300 hover:decoration-primary underline-offset-4 transition-all">
            Bantuan
          </a>
        </div>
      </div>
    </footer>
  );
}
