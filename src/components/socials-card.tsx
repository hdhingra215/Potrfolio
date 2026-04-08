"use client";

import GlassCard from "./glass-card";
import { useSoundContext } from "@/context/sound-context";
import { GithubIcon, LinkedInIcon, InstagramIcon } from "./icons";
import { Mail } from "lucide-react";

const socials = [
  { name: "GitHub", icon: GithubIcon, href: "https://github.com/hdhingra215" },
  { name: "LinkedIn", icon: LinkedInIcon, href: "https://www.linkedin.com/in/himanshudhingra21" },
  { name: "Instagram", icon: InstagramIcon, href: "https://www.instagram.com/hdhingraclicks" },
  { name: "Email", icon: Mail, href: "mailto:hdhingraclicks@gmail.com" },
];

export default function SocialsCard() {
  const { playClick } = useSoundContext();

  return (
    <GlassCard className="col-span-6 md:col-span-5" delay={0.15}>
      <h3 className="text-sm font-semibold text-foreground mb-4 tracking-wide uppercase">
        Connect
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {socials.map((s) => (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-muted-foreground hover:text-foreground transition-colors duration-200 hover:bg-accent"
          >
            <s.icon className="w-3.5 h-3.5" />
            <span className="text-xs font-medium">{s.name}</span>
          </a>
        ))}
      </div>
    </GlassCard>
  );
}
