import { LayoutDashboard, Users, DollarSign, Package, Plus, ChevronDown, Briefcase, LogOut } from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  currentView: 'dashboard' | 'clients' | 'finances' | 'products' | 'projects';
  onViewChange: (view: 'dashboard' | 'clients' | 'finances' | 'products' | 'projects') => void;
  onLogout?: () => void;
}

export function Sidebar({ currentView, onViewChange, onLogout }: SidebarProps) {
  const [showNewMenu, setShowNewMenu] = useState(false);

  const menuItems = [
    { id: 'dashboard' as const, icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'clients' as const, icon: Users, label: 'Clientes' },
    { id: 'projects' as const, icon: Briefcase, label: 'Projetos' },
    { id: 'finances' as const, icon: DollarSign, label: 'Finanças' },
    { id: 'products' as const, icon: Package, label: 'Produtos' },
  ];

  const handleNewClick = (view: 'clients' | 'finances' | 'products' | 'projects') => {
    onViewChange(view);
    setShowNewMenu(false);
  };

  return (
    <div className="w-64 bg-gradient-to-b from-slate-800 to-slate-900 text-white flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl">GestorPro</h1>
        <p className="text-slate-400 text-sm mt-1">Gerenciamento Empresarial</p>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        <div className="text-slate-400 text-xs uppercase tracking-wider px-3 mb-3">
          Gestão
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-700/50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-3 relative">
        <button 
          onClick={() => setShowNewMenu(!showNewMenu)}
          className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-3 rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Novo Registro</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${showNewMenu ? 'rotate-180' : ''}`} />
        </button>
        
        {showNewMenu && (
          <div className="absolute bottom-full left-3 right-3 mb-2 bg-slate-800 rounded-lg shadow-xl border border-slate-700 overflow-hidden">
            <button
              onClick={() => handleNewClick('clients')}
              className="w-full px-4 py-3 text-left hover:bg-slate-700 transition-colors flex items-center gap-3"
            >
              <Users className="w-4 h-4" />
              <span>Novo Cliente</span>
            </button>
            <button
              onClick={() => handleNewClick('projects')}
              className="w-full px-4 py-3 text-left hover:bg-slate-700 transition-colors flex items-center gap-3"
            >
              <Briefcase className="w-4 h-4" />
              <span>Novo Projeto</span>
            </button>
            <button
              onClick={() => handleNewClick('finances')}
              className="w-full px-4 py-3 text-left hover:bg-slate-700 transition-colors flex items-center gap-3"
            >
              <DollarSign className="w-4 h-4" />
              <span>Nova Transação</span>
            </button>
            <button
              onClick={() => handleNewClick('products')}
              className="w-full px-4 py-3 text-left hover:bg-slate-700 transition-colors flex items-center gap-3"
            >
              <Package className="w-4 h-4" />
              <span>Novo Produto</span>
            </button>
          </div>
        )}
      </div>

      {onLogout && (
        <div className="p-3">
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Sair</span>
          </button>
        </div>
      )}
    </div>
  );
}