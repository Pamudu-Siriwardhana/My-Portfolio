import type { IconType } from "react-icons";
import {
  LuAward,
  LuBrainCircuit,
  LuBriefcase,
  LuCode,
  LuDatabase,
  LuHouse,
  LuLanguages,
  LuLayers,
  LuLightbulb,
  LuMail,
  LuNetwork,
  LuRefreshCw,
  LuUser,
  LuUsers,
} from "react-icons/lu";
import { FaJava, FaLinkedinIn } from "react-icons/fa6";
import {
  SiApachemaven,
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiInstagram,
  SiJavascript,
  SiJunit5,
  SiMysql,
  SiPython,
  SiR,
  SiSpringboot,
  SiSpringsecurity,
  SiX,
} from "react-icons/si";
import type { SocialKey } from "@/data/profile";
import type { SectionId } from "@/lib/site";

/** react-icons has no JavaFX logo, so draw an "FX" tile to tell it apart from Java. */
const JavaFxMark: IconType = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <rect x="1.2" y="1.2" width="21.6" height="21.6" rx="4.5" strokeWidth="1.8" />
    <path d="M10.4 7.5H6v9M6 12h3.6M12.6 7.5l5.8 9M18.4 7.5l-5.8 9" />
  </svg>
);

/** Skill icon names used in src/data/profile.ts → icon component. */
export const skillIcons: Record<string, IconType> = {
  python: SiPython,
  r: SiR,
  java: FaJava,
  javascript: SiJavascript,
  sql: SiMysql,
  html: SiHtml5,
  css: SiCss,
  springboot: SiSpringboot,
  springsecurity: SiSpringsecurity,
  javafx: JavaFxMark,
  git: SiGit,
  github: SiGithub,
  maven: SiApachemaven,
  junit: SiJunit5,
  api: LuNetwork,
  ai: LuBrainCircuit,
  team: LuUsers,
  idea: LuLightbulb,
  adapt: LuRefreshCw,
  language: LuLanguages,
  database: LuDatabase,
};

export function SkillIcon({ name, className }: { name: string; className?: string }) {
  const Icon = skillIcons[name] ?? LuCode;
  return <Icon aria-hidden className={className} />;
}

export const socialIcons: Record<SocialKey, IconType> = {
  github: SiGithub,
  linkedin: FaLinkedinIn,
  x: SiX,
  instagram: SiInstagram,
  email: LuMail,
};

export const sectionIcons: Record<SectionId, IconType> = {
  home: LuHouse,
  work: LuBriefcase,
  certifications: LuAward,
  about: LuUser,
  stack: LuLayers,
  contact: LuMail,
};
