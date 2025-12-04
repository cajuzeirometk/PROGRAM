import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { ClientsView } from './components/ClientsView';
import { FinancesView } from './components/FinancesView';
import { ProductsView } from './components/ProductsView';
import { ProjectsView } from './components/ProjectsView';
import { LoginScreen } from './components/LoginScreen';
import { ClientArea } from './components/ClientArea';
import { useDatabase } from './hooks/useDatabase';
import { useEffect } from 'react';

export type Client = {
  id: number;
  name: string;
  email: string;
  phone: string;
  location: string;
  status: 'Ativo' | 'Pendente' | 'Inativo';
  totalSpent: number;
};

export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: string;
  sales: number;
  rating: number;
  status: 'Ativo' | 'Pausado';
};

export type Transaction = {
  id: number;
  description: string;
  category: string;
  amount: number;
  date: string;
  type: 'income' | 'expense';
};

export type Project = {
  id: number;
  clientId: number;
  serviceId: number;
  projectName: string;
  stage: 'informacao' | 'criacao' | 'revisao' | 'alteracao' | 'aprovado' | 'pago';
  createdDate: string;
  value: number;
};

export default function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'clients' | 'finances' | 'products' | 'projects'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const { loadData, saveData, isLoading, isSaving, lastSaved } = useDatabase();
  const [dataLoaded, setDataLoaded] = useState(false);
  
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  const [clients, setClients] = useState<Client[]>([
    {
      id: 1,
      name: 'Maria Silva',
      email: 'maria.silva@email.com',
      phone: '(11) 98765-4321',
      location: 'São Paulo, SP',
      status: 'Ativo',
      totalSpent: 12500,
    },
    {
      id: 2,
      name: 'João Santos',
      email: 'joao.santos@email.com',
      phone: '(21) 99876-5432',
      location: 'Rio de Janeiro, RJ',
      status: 'Ativo',
      totalSpent: 8300,
    },
    {
      id: 3,
      name: 'Ana Costa',
      email: 'ana.costa@email.com',
      phone: '(31) 97654-3210',
      location: 'Belo Horizonte, MG',
      status: 'Pendente',
      totalSpent: 5700,
    },
    {
      id: 4,
      name: 'Pedro Oliveira',
      email: 'pedro.oliveira@email.com',
      phone: '(41) 98123-4567',
      location: 'Curitiba, PR',
      status: 'Ativo',
      totalSpent: 15200,
    },
    {
      id: 5,
      name: 'Carla Mendes',
      email: 'carla.mendes@email.com',
      phone: '(51) 99234-5678',
      location: 'Porto Alegre, RS',
      status: 'Inativo',
      totalSpent: 3400,
    },
  ]);

  const [products, setProducts] = useState<Product[]>([
    {
      id: 1,
      name: 'Consultoria Empresarial',
      category: 'Serviço',
      price: 2500,
      stock: 'Ilimitado',
      sales: 45,
      rating: 4.8,
      status: 'Ativo',
    },
    {
      id: 2,
      name: 'Software de Gestão',
      category: 'Software',
      price: 1200,
      stock: 'Digital',
      sales: 89,
      rating: 4.9,
      status: 'Ativo',
    },
    {
      id: 3,
      name: 'Treinamento Online',
      category: 'Curso',
      price: 850,
      stock: 'Ilimitado',
      sales: 127,
      rating: 4.7,
      status: 'Ativo',
    },
    {
      id: 4,
      name: 'Auditoria Financeira',
      category: 'Serviço',
      price: 3800,
      stock: 'Ilimitado',
      sales: 23,
      rating: 5.0,
      status: 'Ativo',
    },
    {
      id: 5,
      name: 'Planejamento Estratégico',
      category: 'Serviço',
      price: 4200,
      stock: 'Ilimitado',
      sales: 31,
      rating: 4.6,
      status: 'Pausado',
    },
    {
      id: 6,
      name: 'Dashboard Analytics',
      category: 'Software',
      price: 890,
      stock: 'Digital',
      sales: 64,
      rating: 4.5,
      status: 'Ativo',
    },
  ]);

  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 1,
      description: 'Pagamento - Maria Silva',
      category: 'Receita',
      amount: 2500,
      date: '01/12/2024',
      type: 'income',
    },
    {
      id: 2,
      description: 'Fornecedor - Tech Solutions',
      category: 'Despesa',
      amount: 1200,
      date: '02/12/2024',
      type: 'expense',
    },
    {
      id: 3,
      description: 'Pagamento - João Santos',
      category: 'Receita',
      amount: 3800,
      date: '02/12/2024',
      type: 'income',
    },
    {
      id: 4,
      description: 'Aluguel - Escritório',
      category: 'Despesa',
      amount: 4500,
      date: '03/12/2024',
      type: 'expense',
    },
    {
      id: 5,
      description: 'Pagamento - Ana Costa',
      category: 'Receita',
      amount: 1900,
      date: '03/12/2024',
      type: 'income',
    },
  ]);

  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      clientId: 1,
      serviceId: 1,
      projectName: 'Consultoria para Marketing Digital',
      stage: 'aprovado',
      createdDate: '15/11/2024',
      value: 2500,
    },
    {
      id: 2,
      clientId: 2,
      serviceId: 2,
      projectName: 'Implementação de Sistema',
      stage: 'criacao',
      createdDate: '20/11/2024',
      value: 1200,
    },
    {
      id: 3,
      clientId: 3,
      serviceId: 3,
      projectName: 'Curso de Liderança',
      stage: 'revisao',
      createdDate: '25/11/2024',
      value: 850,
    },
  ]);

  // Load data from database on mount
  useEffect(() => {
    const loadInitialData = async () => {
      const data = await loadData();
      if (data && data.clients.length > 0) {
        // Load data from database
        setClients(data.clients);
        setProducts(data.products);
        setTransactions(data.transactions);
        setProjects(data.projects);
      }
      setDataLoaded(true);
    };

    loadInitialData();
  }, []);

  // Function to save all data
  const handleSaveData = async () => {
    const success = await saveData({
      clients,
      products,
      transactions,
      projects,
    });
    
    return success;
  };
  
  // Handle login
  const handleLogin = (email: string, password: string, admin: boolean) => {
    setUserEmail(email);
    setIsAdmin(admin);
    setIsAuthenticated(true);
  };

  // Handle logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsAdmin(false);
    setUserEmail('');
  };

  // Show login screen if not authenticated
  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  // Show client area if authenticated as client
  if (!isAdmin) {
    return (
      <ClientArea 
        onLogout={handleLogout} 
        userEmail={userEmail}
        products={products}
        projects={projects}
      />
    );
  }

  // Show admin area if authenticated as admin
  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView clients={clients} products={products} transactions={transactions} />;
      case 'clients':
        return <ClientsView searchQuery={searchQuery} clients={clients} setClients={setClients} />;
      case 'finances':
        return <FinancesView searchQuery={searchQuery} transactions={transactions} setTransactions={setTransactions} />;
      case 'products':
        return <ProductsView searchQuery={searchQuery} products={products} setProducts={setProducts} />;
      case 'projects':
        return <ProjectsView searchQuery={searchQuery} projects={projects} setProjects={setProjects} clients={clients} products={products} />;
      default:
        return <DashboardView clients={clients} products={products} transactions={transactions} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} onLogout={handleLogout} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          searchQuery={searchQuery} 
          onSearchChange={setSearchQuery}
          onSave={handleSaveData}
          isSaving={isSaving}
          lastSaved={lastSaved}
        />
        <main className="flex-1 overflow-y-auto p-6">
          {isLoading && !dataLoaded ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-600">Carregando dados...</p>
              </div>
            </div>
          ) : (
            renderView()
          )}
        </main>
      </div>
    </div>
  );
}