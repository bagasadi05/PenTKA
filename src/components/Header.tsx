import { Bell, CircleUser, Hexagon } from "lucide-react";

interface HeaderProps {
  isLoggedIn?: boolean;
}

export function Header({ isLoggedIn = false }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-6xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-lg text-primary">
            <Hexagon className="w-6 h-6 fill-primary" />
          </div>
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
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <CircleUser className="w-6 h-6" />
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
