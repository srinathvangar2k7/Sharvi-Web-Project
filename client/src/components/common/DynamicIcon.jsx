import {
  Globe,
  TrendingUp,
  Search,
  Palette,
  Share2,
  Workflow,
  Sparkles,
  Code2,
  Megaphone,
  Layers,
  ShieldCheck,
  Zap,
} from "lucide-react";

const ICON_MAP = {
  Globe,
  TrendingUp,
  Search,
  Palette,
  Share2,
  Workflow,
  Sparkles,
  Code2,
  Megaphone,
  Layers,
  ShieldCheck,
  Zap,
};

export default function DynamicIcon({ name = "Sparkles", className = "h-6 w-6" }) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon className={className} />;
}
