import type { LucideIcon } from "lucide-react";

export interface RowData {
  label: string;
  value: string | number;
  icon: LucideIcon;
  bgColor: string;
  textColor: string;
}

export interface DetailStatCardProps {
  title: string;
  mainIcon: LucideIcon;
  mainIconColor: string;
  rows: RowData[];
  isLoading: boolean;
}


export interface StatCardProps {
  title: string;
  count: string | number;
  subText: string;
  icon: LucideIcon;
  color: "blue" | "green" | "purple" | "yellow";
  isLoading: boolean;
  onClick: () => void;
}
