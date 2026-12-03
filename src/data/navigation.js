import {
  Home,
  ShoppingCart,
  PackageCheck,
  Share2,
  Truck,
  Undo2,
  Settings,
  CalculatorIcon,
  ChartAreaIcon,
  ShieldCheck,
  BellRing,
  Palette,
  Handshake,
  Landmark,
  PackageSearch,
} from "lucide-react";

export const sidebarItems = [
  { id: "dashboard", label: "Dashboard", icon: Home, to: "/dashboard" },
  { id: "orders", label: "Orders", icon: ShoppingCart, to: "/orders" },
  {
    id: "booked-orders",
    label: "Booked orders",
    icon: PackageCheck,
    to: "/booked-orders",
  },
  {
    id: "payments",
    label: "Payments",
    icon: Landmark,
    to: "/payments",
  },
  {
    id: "tracking",
    label: "Tracking",
    icon: PackageSearch,
    to: "/tracking",
  },

  { id: "returns", label: "Returns", icon: Undo2, to: "/returns" },
  {
    id: "zipit-assurance",
    label: "Zipit assurance",
    icon: ShieldCheck,
    to: "/zipit-assurance",
  },
  {
    id: "rate-calculator",
    label: "Calculator",
    icon: CalculatorIcon,
    to: "rate-calculator",
  },
  { id: "channels", label: "Channels", icon: Share2, to: "/channels" },
  { id: "branding", label: "Branding", icon: Palette, to: "/branding" },
  {
    id: "customer-notifications",
    label: "Customer notifications",
    icon: BellRing,
    to: "/customer-notifications",
  },
  { id: "support", label: "Support", icon: ChartAreaIcon, to: "/support" },
  { id: "partner", label: "Partner program", icon: Handshake, to: "/partner" },
  { id: "settings", label: "Settings", icon: Settings, to: "/settings" },
  {
    id: "privacy-policy",
    label: "Privacy policy",
    icon: ShieldCheck,
    to: "/privacy-policy",
  },
];

export { Truck };
