import { ReactNode } from 'react';

interface MetricCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  iconBgColor: string;
}

export function MetricCard({ icon, label, value, iconBgColor }: MetricCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-start gap-4">
        <div className={`${iconBgColor} p-3 rounded-lg`}>
          {icon}
        </div>
        <div>
          <p className="text-gray-600 text-sm mb-1">{label}</p>
          <p className="text-3xl">{value}</p>
        </div>
      </div>
    </div>
  );
}
