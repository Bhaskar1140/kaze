import { Search, Bell, X, Menu } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      console.log(window.scrollY > 50);
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = ["Home", "Browse", "My List", "New"];

  return (
    <nav
      className={`fixed top-0 w-full z-50 h-[68px] flex items-center px-6 md:px-12 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0e1a]/95 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      {/* left logo */}

      <div className="flex items-center gap-2.5">
        <span className="text-2xl text-[#00e5ff] font-bold">風</span>
        <span className="text-xl font-bold tracking-wider text-white">
          KAZE
        </span>
      </div>

      {/* center desktop links */}
      <div className="hidden md:flex items-center gap-8 ml-10">
        {navLinks.map((link) => (
          <a
            key={link}
            href=""
            className="text-sm font-medium text-white/70 hover:text-white transition-colors"
          >
            {link}
          </a>
        ))}
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-5 ml-auto">
        {/* Search */}
        <div className="relative flex items-center">
          {searchOpen && (
            <input
              type="text"
              placeholder="Search anime..."
              autoFocus
              className="absolute right-8 w-64 h-9 px-3 bg-black/40 border border-white/20 rounded text-sm text-white placeholder:-white/40 outline-none focus:border-[#00e5ff]"
            />
          )}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="text-white/70 hover:text-white transition-colors hidden sm:block"
          >
            <Search size={20} />
          </button>
        </div>

        {/* notification */}

        <button className="text-white/70 hover:text-white transition-colors hidden sm:block">
          <Bell size={20} />
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00e5ff] to-blue-600" />
        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="absolute top-[68px] left-0 w-full bg-[#0a0e1a]/95 backdrop-blur-md border-b border-white/10 md:hidden">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-lg font-medium text-white/70 hover:text-[#00e5ff]"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
