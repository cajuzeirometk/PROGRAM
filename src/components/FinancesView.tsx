import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Plus, Edit2, Trash2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState } from 'react';
import { Modal } from './Modal';
import { DeleteConfirmModal } from './DeleteConfirmModal';
import type { Transaction } from '../App';

interface FinancesViewProps {
  searchQuery: string;
  transactions: Transaction[];
  setTransactions: (transactions: Transaction[]) => void;
}

const cashFlowData = [
  { month: 'Jan', receita: 18500, despesa: 12300 },
  { month: 'Fev', receita: 22000, despesa: 14800 },
  { month: 'Mar', receita: 25300, despesa: 16200 },
  { month: 'Abr', receita: 28700, despesa: 18500 },
  { month: 'Mai', receita: 24200, despesa: 15900 },
  { month: 'Jun', receita: 31500, despesa: 19700 },
];

export function FinancesView({ searchQuery, transactions, setTransactions }: FinancesViewProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; transaction: Transaction | null }>({
    isOpen: false,
    transaction: null,
  });

  const [formData, setFormData] = useState({
    description: '',
    category: '',
    amount: 0,
    date: new Date().toISOString().split('T')[0],
    type: 'income' as 'income' | 'expense',
  });

  const filteredTransactions = transactions.filter((transaction) =>
    transaction.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const openNewTransactionModal = () => {
    setEditingTransaction(null);
    setFormData({
      description: '',
      category: '',
      amount: 0,
      date: new Date().toISOString().split('T')[0],
      type: 'income',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setFormData({
      description: transaction.description,
      category: transaction.category,
      amount: transaction.amount,
      date: transaction.date.split('/').reverse().join('-'),
      type: transaction.type,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const formattedDate = formData.date.split('-').reverse().join('/');
    
    if (editingTransaction) {
      // Editar transação existente
      setTransactions(
        transactions.map((t) =>
          t.id === editingTransaction.id
            ? { ...t, ...formData, date: formattedDate }
            : t
        )
      );
    } else {
      // Criar nova transação
      const newTransaction: Transaction = {
        id: Math.max(...transactions.map(t => t.id), 0) + 1,
        ...formData,
        date: formattedDate,
      };
      setTransactions([...transactions, newTransaction]);
    }
    
    setIsModalOpen(false);
  };

  const handleDelete = (transaction: Transaction) => {
    setTransactions(transactions.filter((t) => t.id !== transaction.id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl">Finanças</h2>
          <p className="text-gray-600 mt-1">Acompanhe receitas e despesas</p>
        </div>
        <button
          onClick={openNewTransactionModal}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nova Transação
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">Receitas</span>
            <div className="p-2 bg-emerald-100 rounded-lg">
              <ArrowUpRight className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
          <p className="text-3xl text-emerald-600">
            {totalIncome.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </p>
          <div className="flex items-center gap-1 mt-2 text-sm text-emerald-600">
            <TrendingUp className="w-4 h-4" />
            <span>+12% vs mês anterior</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">Despesas</span>
            <div className="p-2 bg-red-100 rounded-lg">
              <ArrowDownRight className="w-5 h-5 text-red-600" />
            </div>
          </div>
          <p className="text-3xl text-red-600">
            {totalExpense.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </p>
          <div className="flex items-center gap-1 mt-2 text-sm text-red-600">
            <TrendingDown className="w-4 h-4" />
            <span>-5% vs mês anterior</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl p-6 shadow-sm text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm opacity-90">Saldo</span>
          </div>
          <p className="text-3xl">
            {balance.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </p>
          <p className="text-sm mt-2 opacity-90">Diferença receitas - despesas</p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="mb-6">Fluxo de Caixa</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={cashFlowData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Area type="monotone" dataKey="receita" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
            <Area type="monotone" dataKey="despesa" stackId="2" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3>Transações Recentes</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Data</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Descrição</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Categoria</th>
                <th className="px-6 py-3 text-right text-xs text-gray-600 uppercase tracking-wider">Valor</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-600">{transaction.date}</td>
                  <td className="px-6 py-4">{transaction.description}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs ${
                      transaction.type === 'income'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {transaction.category}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-right ${
                    transaction.type === 'income' ? 'text-emerald-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'} {transaction.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => openEditModal(transaction)}
                        className="p-2 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setDeleteConfirm({ isOpen: true, transaction })}
                        className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
                        title="Excluir"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTransaction ? 'Editar Transação' : 'Nova Transação'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Tipo de Transação</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, type: 'income', category: 'Receita' })}
                className={`px-4 py-3 rounded-lg border-2 transition-colors ${
                  formData.type === 'income'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <ArrowUpRight className="w-5 h-5 mx-auto mb-1" />
                Receita
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, type: 'expense', category: 'Despesa' })}
                className={`px-4 py-3 rounded-lg border-2 transition-colors ${
                  formData.type === 'expense'
                    ? 'border-red-600 bg-red-50 text-red-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <ArrowDownRight className="w-5 h-5 mx-auto mb-1" />
                Despesa
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Descrição</label>
            <input
              type="text"
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ex: Pagamento - Cliente XYZ"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Categoria</label>
              <input
                type="text"
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ex: Receita ou Despesa"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Valor (R$)</label>
              <input
                type="number"
                step="0.01"
                required
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) || 0 })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Data</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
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
              {editingTransaction ? 'Salvar Alterações' : 'Criar Transação'}
            </button>
          </div>
        </form>
      </Modal>

      <DeleteConfirmModal
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, transaction: null })}
        onConfirm={() => deleteConfirm.transaction && handleDelete(deleteConfirm.transaction)}
        itemName={deleteConfirm.transaction?.description || ''}
      />
    </div>
  );
}
