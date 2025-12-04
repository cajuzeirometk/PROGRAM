import { Calendar, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import type { Project } from '../App';

interface ClientScheduleProps {
  projects: Project[];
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

export function ClientSchedule({ projects }: ClientScheduleProps) {
  const getStageProgress = (stage: Project['stage']) => {
    const stages: Project['stage'][] = ['informacao', 'criacao', 'revisao', 'alteracao', 'aprovado', 'pago'];
    const currentIndex = stages.indexOf(stage);
    return ((currentIndex + 1) / stages.length) * 100;
  };

  const sortedProjects = [...projects].sort((a, b) => {
    const dateA = new Date(a.createdDate.split('/').reverse().join('-'));
    const dateB = new Date(b.createdDate.split('/').reverse().join('-'));
    return dateB.getTime() - dateA.getTime();
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl mb-2">Meu Cronograma</h2>
        <p className="text-gray-600">Acompanhe o progresso dos seus projetos</p>
      </div>

      {projects.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center border border-gray-100">
          <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-gray-600">Você ainda não possui projetos em andamento</p>
        </div>
      ) : (
        <div className="space-y-6">
          {sortedProjects.map((project) => {
            const progress = getStageProgress(project.stage);
            const isCompleted = project.stage === 'pago';
            
            return (
              <div key={project.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3>{project.projectName}</h3>
                        {isCompleted ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-orange-600" />
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>Iniciado em {project.createdDate}</span>
                        </div>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm ${stageColors[project.stage]}`}>
                      {stageLabels[project.stage]}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Progresso Geral</span>
                      <span className="text-sm font-medium text-gray-900">{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-violet-500 h-3 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-gray-900 mb-3">Etapas do Projeto:</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                      {(['informacao', 'criacao', 'revisao', 'alteracao', 'aprovado', 'pago'] as const).map((stage, index) => {
                        const stages: Project['stage'][] = ['informacao', 'criacao', 'revisao', 'alteracao', 'aprovado', 'pago'];
                        const currentStageIndex = stages.indexOf(project.stage);
                        const isCurrentStage = stage === project.stage;
                        const isCompleted = index <= currentStageIndex;
                        
                        return (
                          <div
                            key={stage}
                            className={`p-3 rounded-lg border-2 transition-all ${
                              isCurrentStage
                                ? 'border-blue-600 bg-blue-50'
                                : isCompleted
                                ? 'border-green-600 bg-green-50'
                                : 'border-gray-200 bg-gray-50'
                            }`}
                          >
                            <div className="flex items-center gap-2 mb-1">
                              {isCompleted && (
                                <CheckCircle className={`w-4 h-4 ${isCurrentStage ? 'text-blue-600' : 'text-green-600'}`} />
                              )}
                              {!isCompleted && (
                                <Clock className="w-4 h-4 text-gray-400" />
                              )}
                              <span className={`text-xs font-medium ${
                                isCurrentStage ? 'text-blue-700' : isCompleted ? 'text-green-700' : 'text-gray-500'
                              }`}>
                                {stageLabels[stage]}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Value */}
                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Valor do Projeto</p>
                      <p className="text-xl text-blue-600">
                        {project.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </p>
                    </div>
                    {!isCompleted && (
                      <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                        Solicitar Atualização
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
