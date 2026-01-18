import { Card, CardContent } from "../../../../components/ui/card";

export const StatCard = ({icon, title, value, color}: any) => {
  return (
    <Card className="border-none shadow-sm overflow-hidden">
      <CardContent className="p-6 flex items-center gap-4">
        <div className={`p-3 rounded-2xl ${color}`}>{icon}</div>
        <div>
          <p className="text-sm font-medium text-zinc-500">{title}</p>
          <h3 className="text-2xl font-bold text-zinc-900">{value}</h3>
        </div>
      </CardContent>
    </Card>
  );
};
