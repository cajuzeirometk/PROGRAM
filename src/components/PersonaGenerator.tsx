import { Users, Sparkles, Download, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface Persona {
  name: string;
  age: string;
  occupation: string;
  income: string;
  goals: string[];
  painPoints: string[];
  behaviors: string[];
  channels: string[];
}

export function PersonaGenerator() {
  const [formData, setFormData] = useState({
    business: '',
    product: '',
    targetAge: '',
    targetIncome: '',
    objectives: '',
  });
  
  const [generatedPersona, setGeneratedPersona] = useState<Persona | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);

    // Simula geração de persona com base nos dados
    setTimeout(() => {
      const persona: Persona = {
        name: 'Maria Silva',
        age: formData.targetAge || '25-35 anos',
        occupation: 'Profissional Autônoma',
        income: formData.targetIncome || 'R$ 3.000 - R$ 8.000/mês',
        goals: [
          'Aumentar a produtividade no trabalho',
          'Encontrar soluções práticas e eficientes',
          'Melhorar a organização pessoal',
          'Investir em desenvolvimento profissional'
        ],
        painPoints: [
          'Falta de tempo para tarefas administrativas',
          'Dificuldade em gerenciar múltiplos projetos',
          'Necessidade de ferramentas mais intuitivas',
          'Orçamento limitado para investimentos'
        ],
        behaviors: [
          'Pesquisa online antes de comprar',
          'Valoriza recomendações de outros usuários',
          'Prefere soluções com período de teste',
          'Ativa em redes sociais profissionais'
        ],
        channels: [
          'Instagram e LinkedIn',
          'Blogs e artigos especializados',
          'YouTube e podcasts',
          'Email marketing'
        ]
      };

      setGeneratedPersona(persona);
      setIsGenerating(false);
    }, 2000);
  };

  const handleCopy = () => {
    if (!generatedPersona) return;

    const text = `
PERSONA: ${generatedPersona.name}

Idade: ${generatedPersona.age}
Ocupação: ${generatedPersona.occupation}
Renda: ${generatedPersona.income}

OBJETIVOS:
${generatedPersona.goals.map(g => `• ${g}`).join('\n')}

DESAFIOS:
${generatedPersona.painPoints.map(p => `• ${p}`).join('\n')}

COMPORTAMENTOS:
${generatedPersona.behaviors.map(b => `• ${b}`).join('\n')}

CANAIS PREFERIDOS:
${generatedPersona.channels.map(c => `• ${c}`).join('\n')}
    `;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl mb-2">Gerador de Persona e Público</h2>
        <p className="text-gray-600">Crie personas detalhadas para sua estratégia de marketing</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Sparkles className="w-6 h-6 text-purple-600" />
            </div>
            <h3>Informações do Negócio</h3>
          </div>

          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Tipo de Negócio</label>
              <input
                type="text"
                value={formData.business}
                onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ex: E-commerce de moda"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Produto/Serviço</label>
              <input
                type="text"
                value={formData.product}
                onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ex: Roupas femininas sustentáveis"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Faixa Etária do Público</label>
              <input
                type="text"
                value={formData.targetAge}
                onChange={(e) => setFormData({ ...formData, targetAge: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ex: 25-40 anos"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Faixa de Renda</label>
              <input
                type="text"
                value={formData.targetIncome}
                onChange={(e) => setFormData({ ...formData, targetIncome: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ex: R$ 3.000 - R$ 8.000/mês"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Objetivos da Campanha</label>
              <textarea
                value={formData.objectives}
                onChange={(e) => setFormData({ ...formData, objectives: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ex: Aumentar vendas online, construir audiência..."
                rows={3}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isGenerating}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-3 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Gerando Persona...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Gerar Persona</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Result */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3>Persona Gerada</h3>
            </div>
            {generatedPersona && (
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Copiar"
                >
                  {copied ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5 text-gray-600" />}
                </button>
                <button
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Baixar"
                >
                  <Download className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            )}
          </div>

          {!generatedPersona ? (
            <div className="text-center py-12">
              <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-gray-600">Preencha o formulário e gere sua persona</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="pb-4 border-b border-gray-200">
                <h4 className="text-xl mb-1">{generatedPersona.name}</h4>
                <p className="text-gray-600">{generatedPersona.occupation}</p>
                <div className="flex gap-4 mt-2 text-sm text-gray-600">
                  <span>📅 {generatedPersona.age}</span>
                  <span>💰 {generatedPersona.income}</span>
                </div>
              </div>

              <div>
                <h5 className="font-medium mb-2">🎯 Objetivos</h5>
                <ul className="space-y-1 text-sm text-gray-700">
                  {generatedPersona.goals.map((goal, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-green-600 mt-0.5">•</span>
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="font-medium mb-2">⚠️ Desafios</h5>
                <ul className="space-y-1 text-sm text-gray-700">
                  {generatedPersona.painPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-orange-600 mt-0.5">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="font-medium mb-2">💡 Comportamentos</h5>
                <ul className="space-y-1 text-sm text-gray-700">
                  {generatedPersona.behaviors.map((behavior, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-blue-600 mt-0.5">•</span>
                      <span>{behavior}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="font-medium mb-2">📱 Canais Preferidos</h5>
                <div className="flex flex-wrap gap-2">
                  {generatedPersona.channels.map((channel, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
                    >
                      {channel}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
