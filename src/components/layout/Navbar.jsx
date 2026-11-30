import {useState, useEffect} from "react";
import {Menu, X, Moon, Sun, Github, Linkedin, Instagram, Terminal as TerminalIcon} from "lucide-react";
import {FaDiscord} from "react-icons/fa";
import {FaXTwitter} from "react-icons/fa6";
import {useNavigate, useLocation, Link} from "react-router-dom";
import {useTheme} from "../../context/ThemeContext";
import {useTerminal} from "../../context/TerminalContext";

const socialLinks = [
  {Icon: Github, href: "https://github.com/Tharunkunamalla", label: "GitHub", hoverColor: "hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10"},
  {Icon: Linkedin, href: "https://www.linkedin.com/in/tharun-kunamalla-/", label: "LinkedIn", hoverColor: "hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10"},
  {Icon: FaXTwitter, href: "https://x.com/Tharunk0509", label: "X (Twitter)", hoverColor: "hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10"},
  {Icon: Instagram, href: "https://instagram.com/__tharun_0509.__", label: "Instagram", hoverColor: "hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10"},
  {Icon: FaDiscord, href: "https://discord.com/users/751713701425446945", label: "Discord", hoverColor: "hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10"},
];

const navItems = [
  {path: "/", label: "Home", kanji: "始"},
  {path: "/about", label: "About", kanji: "侍"},
  {path: "/skills", label: "Skills", kanji: "術"},
  {path: "/projects", label: "Projects", kanji: "創"},
  {path: "/contact", label: "Contact", kanji: "信"},
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [slashingPath, setSlashingPath] = useState(null);
  const [slashTriggerId, setSlashTriggerId] = useState(0);
  const {theme, toggleTheme} = useTheme();
  const {toggleTerminal} = useTerminal();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (path) => {
    setSlashingPath(path);
    setSlashTriggerId((prev) => prev + 1);

    setTimeout(() => {
      setIsMenuOpen(false);
      navigate(path);
    }, 180);

    setTimeout(() => {
      setSlashingPath(null);
    }, 850);
  };

  const isItemActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      className={`fixed left-0 w-full z-40 transition-all duration-300 ease-out will-change-transform ${
        isScrolled
          ? "top-4 px-4 md:px-0 flex justify-center"
          : "top-0 bg-transparent"
      }`}
    >
      <div
        className={`flex justify-between items-center transition-all duration-300 ease-out ${
          isScrolled
            ? "w-full max-w-5xl px-8 py-2.5 rounded-full bg-white/80 dark:bg-[#0c0c0e]/80 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-lg shadow-black/5 dark:shadow-black/40"
            : "w-full container mx-auto px-6 md:px-12 py-5 md:py-7 border border-transparent"
        }`}
      >
        <Link
          to="/"
          className="group relative flex items-center gap-1 text-2xl md:text-3xl font-display font-extrabold tracking-tight text-black dark:text-white shrink-0"
        >
          <span className="w-8 h-8 rounded-lg bg-black dark:bg-white text-white dark:text-black flex items-center justify-center font-black text-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
            T
          </span>
          <span className="bg-gradient-to-r from-black via-zinc-800 to-zinc-500 dark:from-white dark:via-zinc-200 dark:to-zinc-400 bg-clip-text text-transparent transition-all duration-300 group-hover:tracking-wider select-none font-bold">
            harun
          </span>
        </Link>

        {/* Desktop Nav */}
        <div
          className={`relative hidden md:flex items-center gap-1 p-1 rounded-full border backdrop-blur-md transition-all duration-500 overflow-hidden ${
            slashingPath
              ? "bg-black/10 dark:bg-white/10 border-black/25 dark:border-white/30 shadow-[0_0_24px_rgba(0,0,0,0.08)] dark:shadow-[0_0_24px_rgba(255,255,255,0.12)]"
              : "bg-black/5 dark:bg-white/5 border-black/5 dark:border-white/5"
          }`}
        >
          {/* Energy Sweep Across Pill on Tab Change */}
          {slashingPath && (
            <span
              key={`pill-sweep-${slashTriggerId}`}
              className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-black/15 dark:via-white/20 to-transparent animate-nav-aura-sweep"
            />
          )}

          {navItems.map((item) => {
            const active = isItemActive(item.path);
            const isSlashing = slashingPath === item.path;

            return (
              <button
                key={item.path}
                onClick={() => handleNavClick(item.path)}
                className={`relative px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-all duration-300 rounded-full group overflow-hidden select-none ${
                  active
                    ? "text-white dark:text-black font-bold"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
                } ${isSlashing ? "scale-95 duration-100" : ""}`}
              >
                <span className="relative z-10 flex items-center justify-center">
                  {item.label}
                </span>

                {/* Active Pill Background */}
                {active && (
                  <span className="absolute inset-0 rounded-full bg-black dark:bg-white shadow-[0_2px_10px_rgba(0,0,0,0.2)] dark:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300" />
                )}

                {/* Katana Iaijutsu Slash Animation on Click */}
                {isSlashing && (
                  <span
                    key={`slash-${slashTriggerId}`}
                    className="absolute inset-0 pointer-events-none z-20 overflow-hidden rounded-full"
                  >
                    {/* Background Kanji Watermark Flash */}
                    <span className="absolute left-1/2 top-1/2 text-2xl font-serif font-black text-black/40 dark:text-white/50 animate-katana-kanji select-none pointer-events-none">
                      {item.kanji}
                    </span>

                    {/* Razor-sharp Katana Blade Slash Trail */}
                    <span className="absolute inset-[-100%] flex items-center justify-center animate-katana-blade">
                      <span className="w-[200%] h-[2.5px] bg-gradient-to-r from-transparent via-white dark:via-white to-transparent shadow-[0_0_12px_#ffffff,0_0_4px_#38bdf8] rotate-[-35deg]" />
                    </span>

                    {/* Expanding Slice Shockwave / Spark Ring */}
                    <span className="absolute inset-0 rounded-full border border-white/80 dark:border-white/90 animate-katana-shockwave" />

                    {/* Steel Spark Particles */}
                    <span
                      className="absolute top-1/2 left-1/2 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#ffffff] animate-katana-spark"
                      style={{"--tx": "18px", "--ty": "-14px"}}
                    />
                    <span
                      className="absolute top-1/2 left-1/2 w-1 h-1 rounded-full bg-sky-300 shadow-[0_0_4px_#38bdf8] animate-katana-spark"
                      style={{"--tx": "-16px", "--ty": "12px"}}
                    />
                    <span
                      className="absolute top-1/2 left-1/2 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#ffffff] animate-katana-spark"
                      style={{"--tx": "14px", "--ty": "16px"}}
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Socials Desktop */}
          <div className="hidden lg:flex items-center space-x-1 sm:space-x-2">
            {socialLinks.map(({Icon, href, label, hoverColor}, idx) => (
              <a
                key={idx}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`relative p-2.5 text-zinc-600 dark:text-zinc-400 ${hoverColor} rounded-full transition-all duration-300 transform hover:-translate-y-0.5 group`}
              >
                <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-115" />
              </a>
            ))}
          </div>

          <div className="h-6 w-[1px] bg-zinc-300 dark:bg-zinc-800 hidden md:block" />

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white transition-all duration-300"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>

          {/* CLI Terminal Toggle */}
          <button
            onClick={toggleTerminal}
            className="p-2.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white transition-all duration-300"
            aria-label="Toggle CLI terminal"
            title="Toggle CLI Terminal (` or Ctrl + K)"
          >
            <TerminalIcon className="h-5 w-5" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-black dark:text-white transition-colors"
            aria-label="Open mobile navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden transition-opacity duration-500 ${
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Mobile Menu Container */}
      <div
        className={`fixed top-0 right-0 h-screen w-[80vw] max-w-sm bg-white dark:bg-[#09090b] border-l border-zinc-200 dark:border-zinc-800 z-[60] shadow-2xl transform transition-transform duration-500 ease-in-out md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full px-8 py-10">
          <div className="flex justify-between items-center mb-12">
            <span className="text-xl font-display font-bold text-black dark:text-white tracking-wider uppercase">Menu</span>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-900 text-black dark:text-white"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col space-y-6">
            {navItems.map((item, idx) => {
              const active = isItemActive(item.path);
              const isSlashing = slashingPath === item.path;

              return (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className={`relative text-2xl font-display font-bold text-left transition-all duration-300 flex items-center gap-4 group overflow-hidden py-1 ${
                    active
                      ? "text-black dark:text-white translate-x-2"
                      : "text-zinc-400 hover:text-black dark:hover:text-white"
                  } ${isSlashing ? "scale-95" : ""}`}
                >
                  <span className="text-xs opacity-40 font-mono">
                    0{idx + 1}
                  </span>
                  <span className="group-hover:translate-x-2 transition-transform">
                    {item.label}
                  </span>

                  {/* Mobile Katana Slash line */}
                  {isSlashing && (
                    <span
                      key={`mob-slash-${slashTriggerId}`}
                      className="absolute inset-0 pointer-events-none flex items-center"
                    >
                      <span className="w-full h-[2px] bg-gradient-to-r from-transparent via-black dark:via-white to-transparent shadow-[0_0_8px_rgba(255,255,255,0.8)] animate-katana-blade" />
                      <span className="absolute right-4 text-sm font-serif font-black text-black/50 dark:text-white/60 animate-katana-kanji">
                        {item.kanji}
                      </span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-auto py-8 border-t border-zinc-200 dark:border-zinc-800">
            <p className="text-xs text-zinc-500 uppercase tracking-widest font-mono font-semibold mb-4">
              Social Links
            </p>
            <div className="flex gap-4">
              {socialLinks.map(({Icon, href, label}, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
