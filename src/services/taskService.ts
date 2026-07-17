import type { Task, CategoryOption } from '../types';

const STORAGE_KEYS = {
  TASKS: 'todo_app_tasks',
  CATEGORIES: 'todo_app_categories',
  USER_SESSION: 'todo_app_session'
};

export const INITIAL_CATEGORIES: CategoryOption[] = [
  { name: 'Trabalho', color: '#0d9488', bgClass: 'bg-teal-50', textClass: 'text-teal-700' },
  { name: 'Estudos', color: '#059669', bgClass: 'bg-emerald-50', textClass: 'text-emerald-700' },
  { name: 'Pessoal', color: '#475569', bgClass: 'bg-slate-100', textClass: 'text-slate-700' },
  { name: 'Saúde', color: '#e11d48', bgClass: 'bg-rose-50', textClass: 'text-rose-700' },
  { name: 'Finanças', color: '#d97706', bgClass: 'bg-amber-50', textClass: 'text-amber-700' }
];

const INITIAL_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Finalizar relatório mensal de metas',
    description: 'Revisar os números do Q2 e fechar a apresentação para a reunião de diretoria.',
    category: 'Trabalho',
    priority: 'Alta',
    dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Amanhã
    completed: false,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'task-2',
    title: 'Estudar padrões de design em React e clean architecture',
    description: 'Ler os artigos recomendados e praticar a criação de hooks customizados.',
    category: 'Estudos',
    priority: 'Média',
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 3 dias no futuro
    completed: false,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'task-3',
    title: 'Consulta médica preventiva',
    description: 'Exame de rotina anual marcado com o Dr. Carlos.',
    category: 'Saúde',
    priority: 'Alta',
    dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Ontem (Atrasada)
    completed: false,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'task-4',
    title: 'Pagar fatura do cartão de crédito',
    description: 'Verificar lançamentos e agendar o pagamento no app do banco.',
    category: 'Finanças',
    priority: 'Baixa',
    dueDate: new Date().toISOString().split('T')[0], // Hoje
    completed: true,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'task-5',
    title: 'Corrida de 5km no parque',
    description: 'Manter o ritmo aeróbico semanal.',
    category: 'Saúde',
    priority: 'Baixa',
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    completed: true,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const taskService = {
  // --- TAREFAS (CRUD) ---
  
  getTasks(): Task[] {
    const data = localStorage.getItem(STORAGE_KEYS.TASKS);
    if (!data) {
      this.saveTasks(INITIAL_TASKS);
      return INITIAL_TASKS;
    }
    try {
      return JSON.parse(data);
    } catch (e) {
      console.error('Erro ao ler tarefas do localStorage:', e);
      return INITIAL_TASKS;
    }
  },

  saveTasks(tasks: Task[]): void {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  },

  addTask(taskData: Omit<Task, 'id' | 'createdAt' | 'completed'>): Task {
    const tasks = this.getTasks();
    const newTask: Task = {
      ...taskData,
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      completed: false,
      createdAt: new Date().toISOString()
    };
    tasks.unshift(newTask); // Adiciona no início da lista
    this.saveTasks(tasks);
    return newTask;
  },

  updateTask(updatedTask: Task): Task {
    const tasks = this.getTasks();
    const index = tasks.findIndex(t => t.id === updatedTask.id);
    if (index !== -1) {
      tasks[index] = updatedTask;
      this.saveTasks(tasks);
    }
    return updatedTask;
  },

  deleteTask(id: string): void {
    const tasks = this.getTasks();
    const filteredTasks = tasks.filter(t => t.id !== id);
    this.saveTasks(filteredTasks);
  },

  // --- CATEGORIAS ---
  
  getCategories(): CategoryOption[] {
    const data = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    if (!data) {
      this.saveCategories(INITIAL_CATEGORIES);
      return INITIAL_CATEGORIES;
    }
    try {
      return JSON.parse(data);
    } catch (e) {
      console.error('Erro ao ler categorias do localStorage:', e);
      return INITIAL_CATEGORIES;
    }
  },

  saveCategories(categories: CategoryOption[]): void {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
  },

  addCategory(category: CategoryOption): CategoryOption[] {
    const categories = this.getCategories();
    if (!categories.some(c => c.name.toLowerCase() === category.name.toLowerCase())) {
      categories.push(category);
      this.saveCategories(categories);
    }
    return categories;
  },

  // --- SESSÃO (Simulação de Login/Logout) ---

  getCurrentUser(): string | null {
    return localStorage.getItem(STORAGE_KEYS.USER_SESSION);
  },

  login(username: string): void {
    localStorage.setItem(STORAGE_KEYS.USER_SESSION, username);
  },

  logout(): void {
    localStorage.removeItem(STORAGE_KEYS.USER_SESSION);
  }
};
