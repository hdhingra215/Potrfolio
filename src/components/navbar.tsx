"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/context/theme-context";
import { useSoundContext } from "@/context/sound-context";
import { useSound } from "@/hooks/use-sound";
import { switchOnSound } from "@/lib/switch-on";
import { Sun, Moon, Volume2, VolumeX } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { soundEnabled, toggleSound, playClick } = useSoundContext();
  const [playSwitchSound] = useSound(switchOnSound, { soundEnabled });

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-5 px-4"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
    >
      <nav className="flex items-center gap-1 bg-card/70 backdrop-blur-xl border border-border rounded-full px-1.5 py-1.5 shadow-sm">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={playClick}
            className="px-4 py-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground rounded-full transition-colors duration-200"
          >
            {item.label}
          </a>
        ))}

        <div className="w-px h-4 bg-border mx-1" />

        <button
          onClick={() => {
            playSwitchSound();
            toggleTheme();
          }}
          className="p-2 rounded-full hover:bg-accent transition-colors cursor-pointer"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun className="w-3.5 h-3.5 text-muted-foreground" />
          ) : (
            <Moon className="w-3.5 h-3.5 text-muted-foreground" />
          )}
        </button>

        <button
          onClick={() => {
            playClick();
            toggleSound();
          }}
          className="p-2 rounded-full hover:bg-accent transition-colors cursor-pointer"
          aria-label="Toggle sound"
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5 text-muted-foreground" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-muted-foreground" />
          )}
        </button>
      </nav>
    </motion.header>
  );
}
