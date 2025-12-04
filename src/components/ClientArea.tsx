import { useState } from 'react';
import { LogOut, ShoppingBag, Calendar, Users as UsersIcon, LayoutDashboard } from 'lucide-react';
import { ClientProducts } from './ClientProducts';
import { ClientSchedule } from './ClientSchedule';
import { PersonaGenerator } from './PersonaGenerator';
import { ClientDashboard } from './ClientDashboard';
import type { Product, Project } from '../App';

interface ClientAreaProps {
  onLogout: () => void;
  userEmail: string;
  products: Product[];
  projects: Project[];
}

export function ClientArea({ onLogout, userEmail, products, projects }: ClientAreaProps) {
  const [currentView, setCurrentView] = useState<'dashboard' | 'products' | 'schedule' | 'persona'>('dashboard');

  const menuItems = [
    { id: 'dashboard' as const, icon: LayoutDashboard, label: 'Início' },
    { id: 'products' as const, icon: ShoppingBag, label: 'Produtos & Serviços' },
    { id: 'schedule' as const, icon: Calendar, label: 'Meu Cronograma' },
    { id: 'persona' as const, icon: UsersIcon, label: 'Gerador de Persona' },
  ];

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <ClientDashboard projects={projects} products={products} />;
      case 'products':
        return <ClientProducts products={products} />;
      case 'schedule':
        return <ClientSchedule projects={projects} />;
      case 'persona':
        return <PersonaGenerator />;
      default:
        return <ClientDashboard projects={projects} products={products} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-slate-800 to-slate-900 text-white flex flex-col">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-xl">Portal do Cliente</h1>
          <p className="text-sm text-gray-400 mt-1 truncate">{userEmail}</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 shadow-lg'
                    : 'hover:bg-slate-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-700">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-600 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl">Bem-vindo ao Portal</h2>
              <p className="text-gray-600 mt-1">Gerencie seus projetos e explore nossos serviços</p>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {renderView()}
        </main>
      </div>
    </div>
  );
}
