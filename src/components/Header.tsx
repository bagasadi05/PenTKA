import { Bell, CircleUser, Hexagon, LogOut } from "lucide-react";
import logoUrl from "../logo-al-irsyad.png";

interface HeaderProps {
  isLoggedIn?: boolean;
  onLogout?: () => void;
}

export function Header({ isLoggedIn = false, onLogout }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-6xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={logoUrl} alt="MI Al Irsyad Logo" className="w-10 h-10 object-contain" />
          <span className="font-heading font-bold text-xl text-primary">
            MI Al Irsyad
          </span>
        </div>

        <div className="flex items-center gap-4 text-gray-600">
          {isLoggedIn ? (
            <>
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <button 
                onClick={onLogout}
                className="p-2 hover:bg-red-50 hover:text-red-600 rounded-full transition-colors flex items-center gap-1.5 text-sm font-semibold transition-all group active:scale-95"
                title="Keluar"
              >
                <LogOut className="w-4.5 h-4.5 group-hover:translate-x-0.5 transition-transform" />
                <span className="hidden sm:inline">Keluar</span>
              </button>
            </>
          ) : (
            <a
              href="#"
              className="text-sm font-bold text-primary hover:text-primary/80 transition-colors hidden md:block"
            >
              Portal Siswa
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
