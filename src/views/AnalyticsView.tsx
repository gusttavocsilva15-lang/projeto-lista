import React from 'react';
import type { Task, CategoryOption } from '../types';
import { BarChart2, CheckCircle2, AlertCircle, Clock, Target } from 'lucide-react';

interface AnalyticsViewProps {
  tasks: Task[];
  categories: CategoryOption[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ tasks, categories }) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  
  // Tarefas atrasadas (vencem antes de hoje e não estão concluídas)
  const todayStr = new Date().toISOString().split('T')[0];
  const overdueTasks = tasks.filter(t => !t.completed && t.due_date < todayStr).length;

  // Taxa de conclusão
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Estatísticas por Categoria
  const categoryStats = categories.map(cat => {
    const catTasks = tasks.filter(t => t.category === cat.name);
    const catTotal = catTasks.length;
    const catCompleted = catTasks.filter(t => t.completed).length;
    const rate = catTotal > 0 ? Math.round((catCompleted / catTotal) * 100) : 0;
    return {
      category: cat,
      total: catTotal,
      completed: catCompleted,
      rate
    };
  }).filter(stat => stat.total > 0); // Mostra apenas categorias com tarefas

  // Estatísticas por Prioridade
  const priorityStats = (['Alta', 'Média', 'Baixa'] as const).map(p => {
    const priTasks = tasks.filter(t => t.priority === p);
    const priTotal = priTasks.length;
    const priCompleted = priTasks.filter(t => t.completed).length;
    const rate = priTotal > 0 ? Math.round((priCompleted / priTotal) * 100) : 0;
    
    // Cores associadas à prioridade
    const colors = {
      Alta: { text: 'text-rose-600', bg: 'bg-rose-500', border: 'border-rose-100' },
      Média: { text: 'text-amber-600', bg: 'bg-amber-500', border: 'border-amber-100' },
      Baixa: { text: 'text-slate-600', bg: 'bg-slate-500', border: 'border-slate-100' }
    };

    return {
      priority: p,
      total: priTotal,
      completed: priCompleted,
      rate,
      color: colors[p]
    };
  }).filter(stat => stat.total > 0);

  // SVG Circle Progress properties
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (completionRate / 100) * circumference;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Cabeçalho */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <BarChart2 className="h-6 w-6 text-teal-600" />
          Análises de Produtividade
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Acompanhe seu desempenho e estatísticas de conclusão de tarefas.
        </p>
      </div>

      {totalTasks === 0 ? (
        /* Estado Vazio de Análises */
        <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center shadow-sm">
          <div className="mx-auto w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mb-4">
            <Target className="h-8 w-8" />
          </div>
          <h3 className="text-base font-bold text-slate-800">Sem dados suficientes</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Crie tarefas e gerencie suas conclusões para visualizar gráficos de produtividade.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Grid de Métricas Gerais */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Taxa de Conclusão */}
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Conclusão</span>
                <span className="text-2xl font-extrabold text-slate-800">{completionRate}%</span>
                <span className="text-[11px] text-slate-500 block">Eficiência de foco</span>
              </div>
              <div className="relative flex items-center justify-center">
                <svg className="w-18 h-18 transform -rotate-90">
                  <circle cx="36" cy="36" r={radius} className="stroke-slate-100" strokeWidth="5.5" fill="none" />
                  <circle 
                    cx="36" 
                    cy="36" 
                    r={radius} 
                    className="stroke-teal-600 transition-all duration-700 ease-out" 
                    strokeWidth="5.5" 
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute text-xs font-bold text-teal-700">{completionRate}%</div>
              </div>
            </div>

            {/* Pendentes */}
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-teal-50 text-teal-600 rounded-xl">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Pendentes</span>
                <span className="text-2xl font-extrabold text-slate-800">{pendingTasks}</span>
                <span className="text-[11px] text-slate-500">Aguardando foco</span>
              </div>
            </div>

            {/* Concluídas */}
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Concluídas</span>
                <span className="text-2xl font-extrabold text-slate-800">{completedTasks}</span>
                <span className="text-[11px] text-slate-500">De {totalTasks} no total</span>
              </div>
            </div>

            {/* Atrasadas */}
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-center gap-4">
              <div className={`p-3 rounded-xl ${overdueTasks > 0 ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-400'}`}>
                <AlertCircle className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Atrasadas</span>
                <span className={`text-2xl font-extrabold ${overdueTasks > 0 ? 'text-rose-600' : 'text-slate-800'}`}>{overdueTasks}</span>
                <span className="text-[11px] text-slate-500">Prazo expirado</span>
              </div>
            </div>
          </div>

          {/* Gráficos / Seções Detalhadas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Progresso por Categoria */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-800">Conclusão por Categoria</h3>
                <p className="text-xs text-slate-400 mt-0.5">Metas alcançadas em cada grupo</p>
              </div>
              
              <div className="space-y-4 pt-2">
                {categoryStats.map(stat => {
                  const catColor = stat.category.color;
                  return (
                    <div key={stat.category.name} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-semibold">
                        <span className="flex items-center gap-1.5 text-slate-700">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: catColor }} />
                          {stat.category.name}
                        </span>
                        <span className="text-slate-500">
                          {stat.completed}/{stat.total} ({stat.rate}%)
                        </span>
                      </div>
                      
                      {/* Barra de progresso */}
                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all duration-500"
                          style={{ 
                            width: `${stat.rate}%`,
                            backgroundColor: catColor 
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Produtividade por Prioridade */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-800">Foco por Prioridade</h3>
                <p className="text-xs text-slate-400 mt-0.5">Distribuição e taxa de entrega</p>
              </div>

              <div className="space-y-4 pt-2">
                {priorityStats.map(stat => (
                  <div key={stat.priority} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <span className={`flex items-center gap-1.5 ${stat.color.text}`}>
                        {stat.priority}
                      </span>
                      <span className="text-slate-500">
                        {stat.completed}/{stat.total} concluídas
                      </span>
                    </div>

                    {/* Barra de progresso */}
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${stat.color.bg}`}
                        style={{ width: `${stat.rate}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
