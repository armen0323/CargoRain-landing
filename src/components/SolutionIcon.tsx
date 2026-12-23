import {
  ArrowDownUp, Ban, Bell, Bookmark, Building2, Calculator, Clock, FileText, Globe, Handshake, Hash,
  LayoutGrid, MapPin, MessageSquare, Package, Phone, Route, Search, ShieldCheck, SlidersHorizontal, Star,
  TrendingUp, Truck, Users, type LucideIcon,
} from "lucide-react";

/**
 * The icons an admin may pick for a solution, by the code name the panel stores.
 *
 * A fixed list rather than free text on purpose: the panel offers these and nothing else, so a typo cannot
 * leave a hole in the menu, and the page never has to ship an icon library it does not use.
 */
const ICONS: Record<string, LucideIcon> = {
  "layout-grid": LayoutGrid,
  search: Search,
  "map-pin": MapPin,
  route: Route,
  bell: Bell,
  hash: Hash,
  bookmark: Bookmark,
  ban: Ban,
  users: Users,
  phone: Phone,
  "message-square": MessageSquare,
  truck: Truck,
  package: Package,
  "shield-check": ShieldCheck,
  "file-text": FileText,
  calculator: Calculator,
  star: Star,
  clock: Clock,
  "sliders-horizontal": SlidersHorizontal,
  "arrow-down-up": ArrowDownUp,
  building: Building2,
  handshake: Handshake,
  globe: Globe,
  "trending-up": TrendingUp,
};

/** Nothing is drawn for a name the release does not know, so an older site never breaks on a newer panel. */
export function SolutionIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name];
  return Icon ? <Icon className={className} aria-hidden /> : null;
}

export const hasSolutionIcon = (name: string) => name in ICONS;
