import React from 'react';
import type { Task, CategoryOption } from '../types';
import { Calendar, Trash2, Edit2, AlertCircle, Check } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  categoryOption?: CategoryOption;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  categoryOption,
  onToggleComplete,
  onEdit,
  onDelete
}) => {
  const isOverdue = 
    !task.completed && 
    new Date(task.due_date + 'T23:59:59') < new Date();

  // Mapeamento de cores para prioridade
  const priorityStyles = {
    Baixa: 'bg-slate-100 text-slate-700 border-slate-200',
    Média: 'bg-amber-50 text-amber-800 border-amber-200',
    Alta: 'bg-rose-50 text-rose-800 border-rose-200'
  };

  // Cores dinâmicas para a categoria
  const catBg = categoryOption?.bg_class || 'bg-slate-100';
  const catText = categoryOption?.text_class || 'text-slate-700';
  const catColor = categoryOption?.color || '#64748b';

  return (
    <div 
      className={`group relative bg-white border rounded-2xl p-4 transition-all duration-300 hover:shadow-md ${
        task.completed 
          ? 'border-slate-200 bg-slate-50/50 opacity-60' 
          : 'border-slate-100 shadow-sm'
      }`}
    >
      <div className="flex items-start gap-3.5">
        {/* Checkbox customizado */}
        <button
          onClick={() => onToggleComplete(task.id)}
          className={`flex-shrink-0 w-5.5 h-5.5 rounded-full border-2 flex items-center justify-center transition-all duration-200 mt-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-100 ${
            task.completed
              ? 'bg-teal-600 border-teal-600 text-white scale-100'
              : 'border-slate-300 hover:border-teal-500 hover:bg-teal-50/30'
          }`}
          aria-label={task.completed ? "Desmarcar tarefa" : "Marcar tarefa como concluída"}
        >
          {task.completed && <Check className="h-3.5 w-3.5 stroke-[3]" />}
        </button>

        {/* Informações da Tarefa */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-2">
            {/* Título */}
            <h4 
              className={`text-sm font-semibold text-slate-800 break-words pr-6 ${
                task.completed ? 'line-through text-slate-400 font-normal' : ''
              }`}
            >
              {task.title}
            </h4>

            {/* Tags (Categoria + Prioridade) */}
            <div className="flex flex-wrap items-center gap-1.5 flex-shrink-0">
              {/* Categoria */}
              <span 
                className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase border border-transparent ${catBg} ${catText}`}
                style={{ borderColor: `${catColor}15` }}
              >
                {task.category}
              </span>
              
              {/* Prioridade */}
              <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase border ${priorityStyles[task.priority]}`}>
                {task.priority}
              </span>
            </div>
          </div>

          {/* Descrição */}
          {task.description && (
            <p className={`text-xs text-slate-500 mb-3 break-words line-clamp-2 ${
              task.completed ? 'text-slate-400' : ''
            }`}>
              {task.description}
            </p>
          )}

          {/* Rodapé do Card (Prazo / Alertas) */}
          <div className="flex items-center gap-4 text-[11px] text-slate-400 font-medium">
            <span className={`flex items-center gap-1 ${
              isOverdue 
                ? 'text-rose-600 font-bold bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100' 
                : task.completed ? 'text-slate-400' : 'text-slate-500'
            }`}>
              {isOverdue ? (
                <AlertCircle className="h-3.5 w-3.5 stroke-[2.5]" />
              ) : (
                <Calendar className="h-3.5 w-3.5" />
              )}
              Vence: {task.due_date.split('-').reverse().join('/')}
              {isOverdue && ' (Atrasado)'}
            </span>
          </div>
        </div>
      </div>

      {/* Ações (Editar / Excluir) */}
      <div className="absolute right-4 bottom-4 flex items-center gap-1 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          onClick={() => onEdit(task)}
          className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition"
          title="Editar tarefa"
        >
          <Edit2 className="h-4 w-4" />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
          title="Excluir tarefa"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
