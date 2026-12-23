import {
  BadgeCheck,
  Baby,
  Boxes,
  Bus,
  Car,
  CodeXml,
  CreditCard,
  Gauge,
  Globe,
  Layers,
  Leaf,
  MonitorSmartphone,
  Plug,
  Puzzle,
  Radio,
  Rocket,
  Server,
  Smartphone,
  Sparkles,
  Store,
  Trophy,
  Users,
  Utensils,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Achievement, Project, SkillGroup } from "@/lib/types";

export const projectIcons: Record<Project["icon"], LucideIcon> = {
  utensils: Utensils,
  store: Store,
  bus: Bus,
  car: Car,
  wallet: Wallet,
  badge: BadgeCheck,
  sparkles: Sparkles,
  leaf: Leaf,
  baby: Baby,
  users: Users,
};

export const skillIcons: Record<SkillGroup["icon"], LucideIcon> = {
  smartphone: Smartphone,
  layers: Layers,
  boxes: Boxes,
  server: Server,
  plug: Plug,
  wrench: Wrench,
  globe: Globe,
  code: CodeXml,
};

export const achievementIcons: Record<Achievement["icon"], LucideIcon> = {
  rocket: Rocket,
  "credit-card": CreditCard,
  puzzle: Puzzle,
  gauge: Gauge,
  radio: Radio,
  "monitor-smartphone": MonitorSmartphone,
  trophy: Trophy,
};
