import { useState, useEffect, useCallback } from 'react';
import type { ViewType, Task, CategoryOption } from './types';
import * as taskService from './services/supabaseTaskService';
import { supabase } from './lib/supabase';
import { Navbar } from './components/Navbar';
import { TasksView } from './views/TasksView';
import { AnalyticsView } from './views/AnalyticsView';
import { CalendarView } from './views/CalendarView';
import { LoginView } from './views/LoginView';
import { TaskForm } from './components/TaskForm';
import { Loader2 } from 'lucide-react';

function App() {
  // Estados de sessão
  const [username, setUsername] = useState<string | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  // Estados do aplicativo
  const [currentView, setCurrentView] = useState<ViewType>('Tarefas');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [isDataLoading, setIsDataLoading] = useState(false);

  // Controle do modal de formulário
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | undefined>(undefined);

  // Carrega dados do usuário autenticado
  const loadUserData = useCallback(async () => {
    setIsDataLoading(true);
    try {
      const [fetchedTasks, fetchedCategories] = await Promise.all([
        taskService.getTasks(),
        taskService.getCategories(),
      ]);
      setTasks(fetchedTasks);
      setCategories(fetchedCategories);
    } catch (err) {
      console.error('Erro ao carregar dados:', err);
    } finally {
      setIsDataLoading(false);
    }
  }, []);

  // Ouve mudanças de autenticação (login, logout, expiração de sessão)
  useEffect(() => {
    // Verifica sessão existente ao montar
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUsername(session.user.email ?? 'Usuário');
        loadUserData();
      }
      setIsAuthLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session?.user) {
          setUsername(session.user.email ?? 'Usuário');
          loadUserData();
        } else {
          setUsername(null);
          setTasks([]);
          setCategories([]);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [loadUserData]);

  // Handler de login (chamado pelo LoginView após sucesso)
  const handleLogin = (email: string) => {
    setUsername(email);
    setCurrentView('Tarefas');
  };

  // Handler de logout
  const handleLogout = async () => {
    await taskService.signOut();
    setUsername(null);
    setTasks([]);
    setCategories([]);
  };

  // --- Handlers de Tarefas (async) ---

  const handleToggleComplete = async (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const updated = { ...task, completed: !task.completed };
    // Atualiza otimisticamente no estado
    setTasks(prev => prev.map(t => t.id === id ? updated : t));

    try {
      await taskService.updateTask(updated);
    } catch (err) {
      console.error('Erro ao atualizar tarefa:', err);
      // Reverte em caso de erro
      setTasks(prev => prev.map(t => t.id === id ? task : t));
    }
  };

  const handleDeleteTask = async (id: string) => {
    const previousTasks = tasks;
    // Remove otimisticamente
    setTasks(prev => prev.filter(t => t.id !== id));

    try {
      await taskService.deleteTask(id);
    } catch (err) {
      console.error('Erro ao deletar tarefa:', err);
      setTasks(previousTasks);
    }
  };

  const handleOpenForm = (task?: Task) => {
    setTaskToEdit(task);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setTaskToEdit(undefined);
    setIsFormOpen(false);
  };

  const handleSaveTask = async (
    taskData: Omit<Task, 'id' | 'created_at' | 'completed' | 'user_id'>
  ) => {
    try {
      if (taskToEdit) {
        const updated = await taskService.updateTask({ ...taskToEdit, ...taskData });
        setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
      } else {
        const newTask = await taskService.addTask(taskData);
        setTasks(prev => [newTask, ...prev]);
      }
      handleCloseForm();
    } catch (err) {
      console.error('Erro ao salvar tarefa:', err);
    }
  };

  // --- Handler de Categoria ---
  const handleAddCategory = async (newCat: CategoryOption) => {
    try {
      const updatedCats = await taskService.addCategory(newCat);
      setCategories(updatedCats);
    } catch (err) {
      console.error('Erro ao adicionar categoria:', err);
    }
  };

  // Renderiza a view ativa
  const renderView = () => {
    if (isDataLoading) {
      return (
        <div className="flex items-center justify-center h-64 text-slate-400">
          <Loader2 className="h-8 w-8 animate-spin mr-3 text-teal-500" />
          <span className="text-sm font-medium">Carregando seus dados...</span>
        </div>
      );
    }

    switch (currentView) {
      case 'Tarefas':
        return (
          <TasksView
            tasks={tasks}
            categories={categories}
            onToggleComplete={handleToggleComplete}
            onDeleteTask={handleDeleteTask}
            onOpenTaskForm={handleOpenForm}
          />
        );
      case 'Análises':
        return <AnalyticsView tasks={tasks} categories={categories} />;
      case 'Calendário':
        return (
          <CalendarView
            tasks={tasks}
            categories={categories}
            onToggleComplete={handleToggleComplete}
            onEditTask={handleOpenForm}
            onDeleteTask={handleDeleteTask}
          />
        );
      default:
        return null;
    }
  };

  // Tela de loading inicial (verificando sessão)
  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <Loader2 className="h-10 w-10 animate-spin text-teal-500" />
          <p className="text-sm font-medium">Verificando sessão...</p>
        </div>
      </div>
    );
  }

  // Tela de login
  if (!username) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <Navbar
        currentView={currentView}
        onViewChange={setCurrentView}
        username={username}
        onLogout={handleLogout}
      />

      {/* Conteúdo Principal */}
      <main className="flex-grow pb-16 md:pb-6">
        {renderView()}
      </main>

      {/* Modal Formulário (Criar / Editar) */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleSaveTask}
        initialTask={taskToEdit}
        categories={categories}
        onAddCategory={handleAddCategory}
      />

      {/* Rodapé */}
      <footer className="py-6 border-t border-slate-200/60 bg-white text-center text-[10px] font-semibold text-slate-400">
        <div className="max-w-7xl mx-auto px-4">
          Taskly &copy; {new Date().getFullYear()} — Organização com Estilo e Foco · Powered by Supabase ⚡
        </div>
      </footer>
    </div>
  );
}

export default App;
