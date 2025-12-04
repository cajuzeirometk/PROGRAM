import { Briefcase, ShoppingBag, Calendar, TrendingUp } from 'lucide-react';
import type { Product, Project } from '../App';

interface ClientDashboardProps {
  projects: Project[];
  products: Product[];
}

export function ClientDashboard({ projects, products }: ClientDashboardProps) {
  const activeProjects = projects.filter(p => p.stage !== 'pago');
  const completedProjects = projects.filter(p => p.stage === 'pago');
  
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl mb-2">Painel Principal</h2>
        <p className="text-gray-600">Visão geral dos seus projetos e serviços</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Briefcase className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm">Projetos Ativos</p>
          <p className="text-3xl mt-1">{activeProjects.length}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm">Projetos Concluídos</p>
          <p className="text-3xl mt-1">{completedProjects.length}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm">Serviços Disponíveis</p>
          <p className="text-3xl mt-1">{products.filter(p => p.status === 'Ativo').length}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-100 rounded-lg">
              <Calendar className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <p className="text-gray-600 text-sm">Total de Projetos</p>
          <p className="text-3xl mt-1">{projects.length}</p>
        </div>
      </div>

      {/* Recent Projects */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3>Projetos Recentes</h3>
        </div>
        <div className="p-6">
          {projects.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Briefcase className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>Nenhum projeto encontrado</p>
            </div>
          ) : (
            <div className="space-y-4">
              {projects.slice(0, 5).map((project) => (
                <div key={project.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Briefcase className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">{project.projectName}</p>
                      <p className="text-sm text-gray-600">{project.createdDate}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Etapa</p>
                    <p className="font-medium capitalize">{project.stage}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
