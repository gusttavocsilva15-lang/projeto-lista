import { supabase } from '../lib/supabase';
import type { Task, CategoryOption } from '../types';

// Categorias iniciais para novos usuários
export const INITIAL_CATEGORIES: CategoryOption[] = [
  { name: 'Trabalho', color: '#0d9488', bg_class: 'bg-teal-50', text_class: 'text-teal-700' },
  { name: 'Estudos', color: '#059669', bg_class: 'bg-emerald-50', text_class: 'text-emerald-700' },
  { name: 'Pessoal', color: '#475569', bg_class: 'bg-slate-100', text_class: 'text-slate-700' },
  { name: 'Saúde', color: '#e11d48', bg_class: 'bg-rose-50', text_class: 'text-rose-700' },
  { name: 'Finanças', color: '#d97706', bg_class: 'bg-amber-50', text_class: 'text-amber-700' },
];

// --- TAREFAS ---

export async function getTasks(): Promise<Task[]> {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data as Task[];
}

export async function addTask(
  taskData: Omit<Task, 'id' | 'created_at' | 'completed' | 'user_id'>
): Promise<Task> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Usuário não autenticado.');

  const { data, error } = await supabase
    .from('tasks')
    .insert({
      ...taskData,
      user_id: user.id,
      completed: false,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as Task;
}

export async function updateTask(task: Task): Promise<Task> {
  const { data, error } = await supabase
    .from('tasks')
    .update({
      title: task.title,
      description: task.description,
      category: task.category,
      priority: task.priority,
      due_date: task.due_date,
      completed: task.completed,
    })
    .eq('id', task.id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as Task;
}

export async function deleteTask(id: string): Promise<void> {
  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
}

// --- CATEGORIAS ---

export async function getCategories(): Promise<CategoryOption[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name', { ascending: true });

  if (error) throw new Error(error.message);

  // Se o usuário não tem categorias, insere as iniciais
  if (!data || data.length === 0) {
    return seedInitialCategories();
  }

  return data as CategoryOption[];
}

export async function addCategory(category: Omit<CategoryOption, 'id' | 'user_id'>): Promise<CategoryOption[]> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Usuário não autenticado.');

  const { error } = await supabase
    .from('categories')
    .insert({ ...category, user_id: user.id });

  if (error) throw new Error(error.message);
  return getCategories();
}

async function seedInitialCategories(): Promise<CategoryOption[]> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return INITIAL_CATEGORIES;

  const rows = INITIAL_CATEGORIES.map(cat => ({ ...cat, user_id: user.id }));

  const { data, error } = await supabase
    .from('categories')
    .insert(rows)
    .select();

  if (error) {
    console.error('Erro ao criar categorias iniciais:', error.message);
    return INITIAL_CATEGORIES;
  }

  return data as CategoryOption[];
}

// --- AUTENTICAÇÃO ---

export async function signUp(email: string, password: string): Promise<string> {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw new Error(error.message);
  return data.user?.email ?? email;
}

export async function signIn(email: string, password: string): Promise<string> {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw new Error(error.message);
  return data.user.email ?? email;
}

export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}
