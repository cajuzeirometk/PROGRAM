import { DollarSign, Users, Package, TrendingUp } from 'lucide-react';
import { MetricCard } from './MetricCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import type { Client, Product, Transaction } from '../App';

interface DashboardViewProps {
  clients: Client[];
  products: Product[];
  transactions: Transaction[];
}

export function DashboardView({ clients, products, transactions }: DashboardViewProps) {
  const revenueData = [
    { name: 'Jan', value: 12500 },
    { name: 'Fev', value: 15800 },
    { name: 'Mar', value: 18200 },
    { name: 'Abr', value: 22000 },
    { name: 'Mai', value: 19500 },
    { name: 'Jun', value: 25300 },
  ];

  const categoryData = [
    { name: 'Ativos', value: clients.filter(c => c.status === 'Ativo').length, color: '#3b82f6' },
    { name: 'Pendentes', value: clients.filter(c => c.status === 'Pendente').length, color: '#8b5cf6' },
    { name: 'Inativos', value: clients.filter(c => c.status === 'Inativo').length, color: '#10b981' },
  ];

  const totalRevenue = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const activeProducts = products.filter(p => p.status === 'Ativo').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          icon={<DollarSign className="w-6 h-6 text-blue-600" />}
          label="Receita Total"
          value={totalRevenue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          iconBgColor="bg-blue-100"
        />
        <MetricCard
          icon={<Users className="w-6 h-6 text-violet-600" />}
          label="Total de Clientes"
          value={clients.length}
          iconBgColor="bg-violet-100"
        />
        <MetricCard
          icon={<Package className="w-6 h-6 text-emerald-600" />}
          label="Produtos Ativos"
          value={activeProducts}
          iconBgColor="bg-emerald-100"
        />
        <MetricCard
          icon={<TrendingUp className="w-6 h-6 text-orange-600" />}
          label="Crescimento"
          value="+23%"
          iconBgColor="bg-orange-100"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="mb-6">Receita por Mês</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="mb-6">Distribuição de Clientes</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-4">
            {categoryData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-gray-600">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}