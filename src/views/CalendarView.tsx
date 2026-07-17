import React, { useState } from 'react';
import type { Task, CategoryOption } from '../types';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, CheckSquare, Edit2, Trash2 } from 'lucide-react';

interface CalendarViewProps {
  tasks: Task[];
  categories: CategoryOption[];
  onToggleComplete: (id: string) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  tasks,
  categories,
  onToggleComplete,
  onEditTask,
  onDeleteTask
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDateStr, setSelectedDateStr] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const daysOfWeek = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  // Total de dias no mês atual
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  // Primeiro dia do mês (dia da semana: 0 = Domingo, 1 = Segunda, etc.)
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  // Função para navegar pelos meses
  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Retorna as tarefas de um dia específico
  const getTasksForDate = (dateStr: string) => {
    return tasks.filter(t => t.due_date === dateStr);
  };

  // Gera os elementos da grade de dias
  const renderDays = () => {
    const dayElements = [];
    
    // Dias em branco do mês anterior para alinhar
    for (let i = 0; i < firstDayOfMonth; i++) {
      dayElements.push(
        <div key={`empty-${i}`} className="h-16 sm:h-20 border border-slate-50 bg-slate-50/20" />
      );
    }

    // Dias do mês atual
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dayTasks = getTasksForDate(dateStr);
      const isSelected = selectedDateStr === dateStr;
      
      const isToday = 
        new Date().getDate() === day && 
        new Date().getMonth() === month && 
        new Date().getFullYear() === year;

      dayElements.push(
        <button
          key={`day-${day}`}
          onClick={() => setSelectedDateStr(dateStr)}
          className={`h-16 sm:h-20 border border-slate-100 p-1.5 flex flex-col justify-between items-start transition duration-200 text-left focus:outline-none hover:bg-slate-50 ${
            isSelected ? 'bg-teal-50/60 border-teal-200 ring-1 ring-teal-200' : 'bg-white'
          }`}
        >
          <div className="flex justify-between items-center w-full">
            <span className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center ${
              isToday 
                ? 'bg-teal-600 text-white' 
                : isSelected ? 'text-teal-700' : 'text-slate-700'
            }`}>
              {day}
            </span>
            
            {dayTasks.length > 0 && (
              <span className="text-[10px] px-1 bg-slate-100 text-slate-600 rounded font-bold">
                {dayTasks.length}
              </span>
            )}
          </div>

          {/* Marcadores coloridos para categorias de tarefas do dia */}
          <div className="flex gap-1 flex-wrap max-w-full overflow-hidden h-4">
            {dayTasks.slice(0, 3).map(task => {
              const cat = categories.find(c => c.name === task.category);
              return (
                <span 
                  key={task.id}
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: cat?.color || '#cbd5e1' }}
                  title={task.title}
                />
              );
            })}
            {dayTasks.length > 3 && (
              <span className="text-[8px] text-slate-400 font-bold leading-none">+</span>
            )}
          </div>
        </button>
      );
    }

    return dayElements;
  };

  const selectedDateTasks = getTasksForDate(selectedDateStr);
  const formattedSelectedDate = selectedDateStr.split('-').reverse().join('/');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Cabeçalho */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <CalendarIcon className="h-6 w-6 text-teal-600" />
          Calendário de Prazos
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Navegue pelas datas limite para visualizar e gerenciar seus compromissos.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Calendário Mensal */}
        <div className="lg:col-span-2 bg-white border border-slate-100 shadow-sm rounded-3xl p-5 space-y-4">
          
          {/* Controles de Mês */}
          <div className="flex justify-between items-center pb-2">
            <h3 className="text-sm font-bold text-slate-800">
              {monthNames[month]} de {year}
            </h3>
            <div className="flex gap-1.5">
              <button
                onClick={handlePrevMonth}
                className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={handleNextMonth}
                className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Calendário Grid */}
          <div>
            {/* Dias da semana cabeçalho */}
            <div className="grid grid-cols-7 text-center border-b border-slate-100 pb-2 mb-1">
              {daysOfWeek.map(day => (
                <span key={day} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {day}
                </span>
              ))}
            </div>
            
            {/* Dias do mês grid */}
            <div className="grid grid-cols-7 border-l border-t border-slate-100 rounded-lg overflow-hidden">
              {renderDays()}
            </div>
          </div>

        </div>

        {/* Painel Lateral: Tarefas do Dia Selecionado */}
        <div className="bg-white border border-slate-100 shadow-sm rounded-3xl p-6 flex flex-col h-[400px] lg:h-auto">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-800">
              Tarefas para {formattedSelectedDate}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {selectedDateTasks.length} {selectedDateTasks.length === 1 ? 'tarefa agendada' : 'tarefas agendadas'}
            </p>
          </div>

          <div className="flex-1 overflow-y-auto pt-4 space-y-3">
            {selectedDateTasks.length > 0 ? (
              selectedDateTasks.map(task => {
                const cat = categories.find(c => c.name === task.category);
                
                return (
                  <div 
                    key={task.id} 
                    className={`p-3 border rounded-xl flex items-start justify-between gap-2 transition-all ${
                      task.completed 
                        ? 'bg-slate-50/50 border-slate-200 opacity-60' 
                        : 'bg-white border-slate-100 shadow-sm'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 flex-1 min-w-0">
                      <button
                        onClick={() => onToggleComplete(task.id)}
                        className={`flex-shrink-0 w-4.5 h-4.5 rounded-full border flex items-center justify-center transition-all duration-200 mt-0.5 cursor-pointer ${
                          task.completed
                            ? 'bg-teal-600 border-teal-600 text-white'
                            : 'border-slate-300 hover:border-teal-500 hover:bg-teal-50/30'
                        }`}
                      >
                        {task.completed && <span className="text-[9px] font-bold">✓</span>}
                      </button>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className={`text-xs font-semibold text-slate-800 break-words pr-2 ${
                          task.completed ? 'line-through text-slate-400' : ''
                        }`}>
                          {task.title}
                        </h4>
                        <div className="flex gap-1.5 items-center mt-1.5">
                          <span 
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: cat?.color }}
                          />
                          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                            {task.category}
                          </span>
                          <span className="text-[9px] text-slate-400">•</span>
                          <span className="text-[9px] font-medium text-slate-500">
                            Prioridade: {task.priority}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Botões de Ação no Calendário */}
                    <div className="flex items-center gap-0.5">
                      <button
                        onClick={() => onEditTask(task)}
                        className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition"
                        title="Editar tarefa"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => onDeleteTask(task.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                        title="Excluir tarefa"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="h-full flex flex-col justify-center items-center text-center text-slate-400 py-10">
                <CheckSquare className="h-8 w-8 stroke-[1.5] mb-2 text-slate-300" />
                <p className="text-xs font-semibold">Sem tarefas para este dia</p>
                <p className="text-[10px] text-slate-400 max-w-[150px] mt-0.5">
                  Organize-se definindo este prazo para alguma tarefa pendente.
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
