import React, { useState, useEffect } from 'react';
import type { Task, CategoryOption } from '../types';
import { X, Plus, Calendar } from 'lucide-react';

interface TaskFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (taskData: any) => void;
  initialTask?: Task;
  categories: CategoryOption[];
  onAddCategory: (category: CategoryOption) => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialTask,
  categories,
  onAddCategory
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState<'Alta' | 'Média' | 'Baixa'>('Média');
  const [due_date, setDueDate] = useState('');
  
  // Controle para adicionar nova categoria
  const [showNewCategoryForm, setShowNewCategoryForm] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');

  // Cores sugeridas para nova categoria
  const PRESET_COLORS = [
    { color: '#0d9488', bg_class: 'bg-teal-50', text_class: 'text-teal-700' }, // Teal
    { color: '#059669', bg_class: 'bg-emerald-50', text_class: 'text-emerald-700' }, // Emerald
    { color: '#3b82f6', bg_class: 'bg-blue-50', text_class: 'text-blue-700' }, // Blue
    { color: '#ea580c', bg_class: 'bg-orange-50', text_class: 'text-orange-700' }, // Orange
    { color: '#e11d48', bg_class: 'bg-rose-50', text_class: 'text-rose-700' }, // Rose
    { color: '#d97706', bg_class: 'bg-amber-50', text_class: 'text-amber-700' }, // Amber
    { color: '#475569', bg_class: 'bg-slate-100', text_class: 'text-slate-700' } // Slate
  ];

  const [selectedColorPreset, setSelectedColorPreset] = useState(PRESET_COLORS[0]);

  // Sincroniza dados ao abrir para edição ou nova tarefa
  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title);
      setDescription(initialTask.description || '');
      setCategory(initialTask.category);
      setPriority(initialTask.priority);
      setDueDate(initialTask.due_date);
    } else {
      setTitle('');
      setDescription('');
      setCategory(categories[0]?.name || '');
      setPriority('Média');
      setDueDate(new Date().toISOString().split('T')[0]); // Hoje por padrão
    }
    setShowNewCategoryForm(false);
  }, [initialTask, isOpen, categories]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !category) return;
    
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      due_date
    });
    onClose();
  };

  const handleCreateCategory = () => {
    if (!newCategoryName.trim()) return;
    
    const catName = newCategoryName.trim();
    // Verifica se já existe
    if (categories.some(c => c.name.toLowerCase() === catName.toLowerCase())) {
      setCategory(categories.find(c => c.name.toLowerCase() === catName.toLowerCase())!.name);
      setShowNewCategoryForm(false);
      setNewCategoryName('');
      return;
    }

    const newCat: CategoryOption = {
      name: catName,
      color: selectedColorPreset.color,
      bg_class: selectedColorPreset.bg_class,
      text_class: selectedColorPreset.text_class
    };

    onAddCategory(newCat);
    setCategory(catName);
    setNewCategoryName('');
    setShowNewCategoryForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-lg rounded-2xl shadow-xl border border-slate-100 overflow-hidden transform transition-all duration-300 scale-100 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <h3 className="text-lg font-bold text-slate-900">
            {initialTask ? 'Editar Tarefa' : 'Criar Nova Tarefa'}
          </h3>
          <button 
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
          {/* Título da Tarefa */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Título da Tarefa *
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Entregar relatório de metas"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition duration-200 text-slate-800 placeholder-slate-400 text-sm focus:outline-none"
            />
          </div>

          {/* Descrição */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Descrição (Opcional)
            </label>
            <textarea
              placeholder="Adicione detalhes sobre a tarefa..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition duration-200 text-slate-800 placeholder-slate-400 text-sm focus:outline-none resize-none"
            />
          </div>

          {/* Categorização e Adição de Nova */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Categoria
              </label>
              {!showNewCategoryForm && (
                <button
                  type="button"
                  onClick={() => setShowNewCategoryForm(true)}
                  className="text-xs text-teal-600 hover:text-teal-700 font-semibold flex items-center gap-0.5 hover:underline"
                >
                  <Plus className="h-3 w-3" /> Nova Categoria
                </button>
              )}
            </div>

            {showNewCategoryForm ? (
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Nome da categoria (ex: Viagem)"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 focus:border-teal-500 focus:outline-none text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleCreateCategory}
                    disabled={!newCategoryName.trim()}
                    className="px-3 py-1.5 bg-teal-600 text-white rounded-lg text-xs font-semibold hover:bg-teal-700 transition disabled:opacity-50"
                  >
                    Adicionar
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowNewCategoryForm(false)}
                    className="p-1.5 text-slate-400 hover:text-slate-600 transition"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                
                {/* Seleção de cor da categoria */}
                <div>
                  <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Selecione uma cor para a tag:
                  </span>
                  <div className="flex gap-2 flex-wrap">
                    {PRESET_COLORS.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedColorPreset(preset)}
                        className={`w-6 h-6 rounded-full border-2 transition-all duration-200 flex items-center justify-center ${
                          selectedColorPreset.color === preset.color
                            ? 'border-slate-800 scale-110'
                            : 'border-transparent hover:scale-105'
                        }`}
                        style={{ backgroundColor: preset.color }}
                      >
                        {selectedColorPreset.color === preset.color && (
                          <div className="w-1.5 h-1.5 rounded-full bg-white" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition duration-200 text-slate-800 text-sm focus:outline-none bg-white"
              >
                {categories.map((cat) => (
                  <option key={cat.name} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Grid de Prioridade e Data */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Prioridade */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                Prioridade
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Baixa', 'Média', 'Alta'] as const).map((p) => {
                  const colors = {
                    Baixa: 'border-slate-200 text-slate-600 hover:bg-slate-50 active:bg-slate-100',
                    Média: 'border-amber-200 text-amber-700 hover:bg-amber-50 active:bg-amber-100',
                    Alta: 'border-rose-200 text-rose-700 hover:bg-rose-50 active:bg-rose-100'
                  };
                  const activeColors = {
                    Baixa: 'bg-slate-100 border-slate-500 text-slate-900 font-semibold',
                    Média: 'bg-amber-100 border-amber-500 text-amber-900 font-semibold',
                    Alta: 'bg-rose-100 border-rose-500 text-rose-900 font-semibold'
                  };
                  const isSelected = priority === p;

                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={`py-2 text-xs rounded-xl border text-center transition-all duration-200 ${
                        isSelected ? activeColors[p] : colors[p]
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Data de Vencimento */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" /> Data Limite
              </label>
              <input
                type="date"
                required
                value={due_date}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition duration-200 text-slate-800 text-sm focus:outline-none"
              />
            </div>
          </div>
        </form>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50 transition"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            disabled={!title.trim() || !category}
            className="px-5 py-2 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-xl text-sm font-bold shadow-md shadow-teal-100 hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:shadow-none"
          >
            {initialTask ? 'Salvar Alterações' : 'Criar Tarefa'}
          </button>
        </div>
      </div>
    </div>
  );
};
