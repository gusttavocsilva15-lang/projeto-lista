import React, { useState } from 'react';
import type { Task, CategoryOption } from '../types';
import { TaskCard } from '../components/TaskCard';
import { Plus, Search, SlidersHorizontal, FolderOpen } from 'lucide-react';

interface TasksViewProps {
  tasks: Task[];
  categories: CategoryOption[];
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onOpenTaskForm: (task?: Task) => void;
}

export const TasksView: React.FC<TasksViewProps> = ({
  tasks,
  categories,
  onToggleComplete,
  onDeleteTask,
  onOpenTaskForm
}) => {
  // Estados de Filtro e Busca
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Todas' | 'Pendentes' | 'Concluídas'>('Todas');
  const [categoryFilter, setCategoryFilter] = useState<string>('Todas');
  const [priorityFilter, setPriorityFilter] = useState<string>('Todas');
  const [sortBy, setSortBy] = useState<'due_date' | 'priority' | 'created_at'>('due_date');

  // Filtragem
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = 
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()));
      
    const matchesStatus = 
      statusFilter === 'Todas' ||
      (statusFilter === 'Pendentes' && !task.completed) ||
      (statusFilter === 'Concluídas' && task.completed);
      
    const matchesCategory = 
      categoryFilter === 'Todas' ||
      task.category === categoryFilter;

    const matchesPriority =
      priorityFilter === 'Todas' ||
      task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
  });

  // Ordenação
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === 'due_date') {
      return new Date(a.due_date).getTime() - new Date(b.due_date).getTime();
    }
    if (sortBy === 'created_at') {
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
    if (sortBy === 'priority') {
      const priorityWeight = { Alta: 3, Média: 2, Baixa: 1 };
      return priorityWeight[b.priority] - priorityWeight[a.priority];
    }
    return 0;
  });

  // Contadores
  const pendingCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Minhas Tarefas</h1>
          <p className="text-sm text-slate-500 mt-1">
            Você tem <span className="font-semibold text-teal-600">{pendingCount} tarefas pendentes</span> e <span className="font-semibold text-slate-600">{completedCount} concluídas</span>.
          </p>
        </div>
        
        <button
          onClick={() => onOpenTaskForm()}
          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-xl text-sm font-bold shadow-md shadow-teal-100 hover:shadow-lg transition-all duration-200"
        >
          <Plus className="h-4.5 w-4.5" />
          Nova Tarefa
        </button>
      </div>

      {/* Painel de Busca e Filtros */}
      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Barra de Busca */}
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="h-4 w-4" />
            </div>
            <input
              type="text"
              placeholder="Buscar tarefas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 transition"
            />
          </div>

          {/* Filtros de Status (Botões rápidos) */}
          <div className="flex border border-slate-200 rounded-xl overflow-hidden p-0.5 bg-slate-50 flex-shrink-0 self-start md:self-auto">
            {(['Todas', 'Pendentes', 'Concluídas'] as const).map(status => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                  statusFilter === status
                    ? 'bg-white text-slate-800 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Linha secundária de filtros específicos */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-3 items-center">
            {/* Categoria */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-400 font-medium">Categoria:</span>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-2.5 py-1 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 font-medium focus:outline-none focus:border-teal-500"
              >
                <option value="Todas">Todas</option>
                {categories.map(cat => (
                  <option key={cat.name} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Prioridade */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-400 font-medium">Prioridade:</span>
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="px-2.5 py-1 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 font-medium focus:outline-none focus:border-teal-500"
              >
                <option value="Todas">Todas</option>
                <option value="Alta">Alta</option>
                <option value="Média">Média</option>
                <option value="Baixa">Baixa</option>
              </select>
            </div>
          </div>

          {/* Ordenação */}
          <div className="flex items-center gap-1.5 self-end">
            <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
              <SlidersHorizontal className="h-3 w-3" /> Ordenar por:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-2.5 py-1 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 font-medium focus:outline-none focus:border-teal-500"
            >
              <option value="due_date">Prazo</option>
              <option value="priority">Prioridade</option>
              <option value="created_at">Data de Criação</option>
            </select>
          </div>
        </div>
      </div>

      {/* Listagem de Tarefas */}
      {sortedTasks.length > 0 ? (
        <div className="grid grid-cols-1 gap-3.5">
          {sortedTasks.map(task => {
            const catOpt = categories.find(c => c.name === task.category);
            return (
              <TaskCard
                key={task.id}
                task={task}
                categoryOption={catOpt}
                onToggleComplete={onToggleComplete}
                onEdit={onOpenTaskForm}
                onDelete={onDeleteTask}
              />
            );
          })}
        </div>
      ) : (
        /* Estado Vazio */
        <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center shadow-sm">
          <div className="mx-auto w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mb-4">
            <FolderOpen className="h-8 w-8" />
          </div>
          <h3 className="text-base font-bold text-slate-800">Nenhuma tarefa encontrada</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            {searchQuery || categoryFilter !== 'Todas' || priorityFilter !== 'Todas' || statusFilter !== 'Todas'
              ? 'Tente ajustar seus filtros ou termos de pesquisa para encontrar o que procura.'
              : 'Comece criando sua primeira tarefa de produtividade agora mesmo!'}
          </p>
          {(searchQuery || categoryFilter !== 'Todas' || priorityFilter !== 'Todas' || statusFilter !== 'Todas') ? (
            <button
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('Todas');
                setPriorityFilter('Todas');
                setStatusFilter('Todas');
              }}
              className="mt-4 inline-flex px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 transition"
            >
              Limpar Filtros
            </button>
          ) : (
            <button
              onClick={() => onOpenTaskForm()}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2.5 bg-teal-600 text-white rounded-xl text-xs font-bold hover:bg-teal-700 transition"
            >
              Criar Primeira Tarefa
            </button>
          )}
        </div>
      )}
    </div>
  );
};
