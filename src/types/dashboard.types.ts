import { type LucideIcon } from "lucide-react";

export interface TableActionsType {
  label: string;
  icon: LucideIcon;
  variant?: "default" | "destructive";
  onclick: () => void;
}
