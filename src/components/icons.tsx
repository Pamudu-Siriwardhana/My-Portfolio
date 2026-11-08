import type { IconType } from "react-icons";
import {
  SiApachemaven,
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJunit5,
  SiPython,
  SiR,
  SiSpringboot,
  SiSpringsecurity,
} from "react-icons/si";
import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaJava,
  FaLanguage,
  FaLightbulb,
  FaLinkedin,
  FaShuffle,
  FaUsers,
  FaXTwitter,
} from "react-icons/fa6";
import { TbApi, TbBrain, TbDatabase, TbCode, TbWindow } from "react-icons/tb";
import type { SocialKey } from "@/data/profile";

/** Icon names you can use for skills in src/data/profile.ts */
const skillIcons: Record<string, IconType> = {
  python: SiPython,
  r: SiR,
  java: FaJava,
  javascript: SiJavascript,
  sql: TbDatabase,
  html: SiHtml5,
  css: SiCss,
  springboot: SiSpringboot,
  springsecurity: SiSpringsecurity,
  javafx: TbWindow,
  git: SiGit,
  github: SiGithub,
  maven: SiApachemaven,
  junit: SiJunit5,
  api: TbApi,
  ai: TbBrain,
  team: FaUsers,
  idea: FaLightbulb,
  adapt: FaShuffle,
  language: FaLanguage,
};

export function SkillIcon({ name, className }: { name: string; className?: string }) {
  const Icon = skillIcons[name] ?? TbCode;
  return <Icon aria-hidden className={className} />;
}

const socialIcons: Record<SocialKey, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  x: FaXTwitter,
  instagram: FaInstagram,
  email: FaEnvelope,
};

export function SocialIcon({ name, className }: { name: SocialKey; className?: string }) {
  const Icon = socialIcons[name];
  return <Icon aria-hidden className={className} />;
}
