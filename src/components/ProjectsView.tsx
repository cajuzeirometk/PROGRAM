import { Briefcase, Edit2, Trash2, Plus, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Modal } from './Modal';
import { DeleteConfirmModal } from './DeleteConfirmModal';
import type { Project, Client, Product } from '../App';

interface ProjectsViewProps {
  searchQuery: string;
  projects: Project[];
  setProjects: (projects: Project[]) => void;
  clients: Client[];
  products: Product[];
}

const stageLabels = {
  informacao: 'Informação',
  criacao: 'Criação',
  revisao: 'Revisão',
  alteracao: 'Alteração',
  aprovado: 'Aprovado',
  pago: 'Pago',
};

const stageColors = {
  informacao: 'bg-gray-100 text-gray-700',
  criacao: 'bg-blue-100 text-blue-700',
  revisao: 'bg-yellow-100 text-yellow-700',
  alteracao: 'bg-orange-100 text-orange-700',
  aprovado: 'bg-emerald-100 text-emerald-700',
  pago: 'bg-purple-100 text-purple-700',
};

export function ProjectsView({ searchQuery, projects, setProjects, clients, products }: ProjectsViewProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; project: Project | null }>({
    isOpen: false,
    project: null,
  });
  const [clientFilter, setClientFilter] = useState<string>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  
  const [formData, setFormData] = useState({
    clientId: 0,
    serviceId: 0,
    projectName: '',
    stage: 'informacao' as Project['stage'],
    createdDate: new Date().toISOString().split('T')[0],
    value: 0,
  });

  const filteredProjects = projects.filter((project) => {
    const client = clients.find(c => c.id === project.clientId);
    const service = products.find(p => p.id === project.serviceId);
    
    const matchesSearch = 
      project.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service?.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesClient = clientFilter === 'all' || project.clientId === parseInt(clientFilter);
    const matchesService = serviceFilter === 'all' || project.serviceId === parseInt(serviceFilter);
    
    return matchesSearch && matchesClient && matchesService;
  });

  const openNewProjectModal = () => {
    setEditingProject(null);
    setFormData({
      clientId: clients.length > 0 ? clients[0].id : 0,
      serviceId: products.length > 0 ? products[0].id : 0,
      projectName: '',
      stage: 'informacao',
      createdDate: new Date().toISOString().split('T')[0],
      value: 0,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (project: Project) => {
    setEditingProject(project);
    setFormData({
      clientId: project.clientId,
      serviceId: project.serviceId,
      projectName: project.projectName,
      stage: project.stage,
      createdDate: project.createdDate.split('/').reverse().join('-'),
      value: project.value,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const formattedDate = formData.createdDate.split('-').reverse().join('/');
    
    if (editingProject) {
      setProjects(
        projects.map((p) =>
          p.id === editingProject.id
            ? { ...p, ...formData, createdDate: formattedDate }
            : p
        )
      );
    } else {
      const newProject: Project = {
        id: Math.max(...projects.map(p => p.id), 0) + 1,
        ...formData,
        createdDate: formattedDate,
      };
      setProjects([...projects, newProject]);
    }
    
    setIsModalOpen(false);
  };

  const handleDelete = (project: Project) => {
    setProjects(projects.filter((p) => p.id !== project.id));
  };

  const getStageProgress = (stage: Project['stage']) => {
    const stages: Project['stage'][] = ['informacao', 'criacao', 'revisao', 'alteracao', 'aprovado', 'pago'];
    const currentIndex = stages.indexOf(stage);
    return ((currentIndex + 1) / stages.length) * 100;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl">Projetos</h2>
          <p className="text-gray-600 mt-1">Gerencie todos os projetos dos clientes</p>
        </div>
        <div className="flex gap-2">
          <select 
            value={clientFilter}
            onChange={(e) => setClientFilter(e.target.value)}
            className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Todos os Clientes</option>
            {clients.map(client => (
              <option key={client.id} value={client.id}>{client.name}</option>
            ))}
          </select>
          <select 
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Todos os Serviços</option>
            {products.map(product => (
              <option key={product.id} value={product.id}>{product.name}</option>
            ))}
          </select>
          <button
            onClick={openNewProjectModal}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Novo Projeto
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => {
          const client = clients.find(c => c.id === project.clientId);
          const service = products.find(p => p.id === project.serviceId);
          
          return (
            <div key={project.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-violet-500 rounded-lg">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <div className="flex gap-1">
                  <button 
                    onClick={() => openEditModal(project)}
                    className="p-2 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors"
                    title="Editar"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setDeleteConfirm({ isOpen: true, project })}
                    className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
                    title="Excluir"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="mb-2">{project.projectName}</h3>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>Cliente:</span>
                  <span className="font-medium text-gray-900">{client?.name || 'N/A'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>Serviço:</span>
                  <span className="font-medium text-gray-900">{service?.name || 'N/A'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>Data:</span>
                  <span className="font-medium text-gray-900">{project.createdDate}</span>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Progresso</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${stageColors[project.stage]}`}>
                    {stageLabels[project.stage]}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-violet-500 h-2 rounded-full transition-all"
                    style={{ width: `${getStageProgress(project.stage)}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div>
                  <p className="text-sm text-gray-600">Valor</p>
                  <p className="text-xl text-blue-600">
                    {project.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3>Lista Completa de Projetos</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Projeto</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Cliente</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Serviço</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Etapa</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Progresso</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Valor</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredProjects.map((project) => {
                const client = clients.find(c => c.id === project.clientId);
                const service = products.find(p => p.id === project.serviceId);
                
                return (
                  <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <Briefcase className="w-5 h-5 text-blue-600" />
                        </div>
                        <span>{project.projectName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">{client?.name || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{service?.name || 'N/A'}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs ${stageColors[project.stage]}`}>
                        {stageLabels[project.stage]}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-violet-500 h-2 rounded-full"
                            style={{ width: `${getStageProgress(project.stage)}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-600">{Math.round(getStageProgress(project.stage))}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {project.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => openEditModal(project)}
                          className="p-2 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setDeleteConfirm({ isOpen: true, project })}
                          className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
                          title="Excluir"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProject ? 'Editar Projeto' : 'Novo Projeto'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Nome do Projeto</label>
            <input
              type="text"
              required
              value={formData.projectName}
              onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ex: Website Institucional"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Cliente</label>
              <select
                required
                value={formData.clientId}
                onChange={(e) => setFormData({ ...formData, clientId: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Selecione um cliente</option>
                {clients.map(client => (
                  <option key={client.id} value={client.id}>{client.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Serviço</label>
              <select
                required
                value={formData.serviceId}
                onChange={(e) => setFormData({ ...formData, serviceId: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Selecione um serviço</option>
                {products.map(product => (
                  <option key={product.id} value={product.id}>{product.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Etapa do Projeto</label>
              <select
                value={formData.stage}
                onChange={(e) => setFormData({ ...formData, stage: e.target.value as Project['stage'] })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="informacao">Informação</option>
                <option value="criacao">Criação</option>
                <option value="revisao">Revisão</option>
                <option value="alteracao">Alteração</option>
                <option value="aprovado">Aprovado</option>
                <option value="pago">Pago</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Data de Criação</label>
              <input
                type="date"
                required
                value={formData.createdDate}
                onChange={(e) => setFormData({ ...formData, createdDate: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Valor do Projeto (R$)</label>
            <input
              type="number"
              step="0.01"
              required
              value={formData.value}
              onChange={(e) => setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="0.00"
            />
          </div>

          <div className="flex gap-3 justify-end pt-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              {editingProject ? 'Salvar Alterações' : 'Criar Projeto'}
            </button>
          </div>
        </form>
      </Modal>

      <DeleteConfirmModal
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, project: null })}
        onConfirm={() => deleteConfirm.project && handleDelete(deleteConfirm.project)}
        itemName={deleteConfirm.project?.projectName || ''}
      />
    </div>
  );
}
