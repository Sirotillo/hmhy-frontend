import { DollarSign, CheckCircle, Clock } from "lucide-react";
import { DetailStatCard } from "./DetailStatCard";

export const PaymentDetailCard = () => {
  const rows = [
    {
      label: "Jami",
      value: "0",
      icon: CheckCircle,
      bgColor: "bg-yellow-50",
      textColor: "text-yellow-600",
    },
    {
      label: "Kutilmoqda",
      value: "0",
      icon: Clock,
      bgColor: "bg-orange-50",
      textColor: "text-orange-600",
    },
  ];

  return (
    <DetailStatCard
      title="To‘lovlar"
      mainIcon={DollarSign}
      mainIconColor="text-yellow-600"
      rows={rows}
      isLoading={false}
    />
  );
};
