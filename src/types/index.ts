export interface Task {
  id: string;           // UUID gerado pelo Supabase
  user_id?: string;     // UUID do usuário autenticado
  title: string;
  description?: string;
  category: string;     // Ex: 'Trabalho', 'Pessoal', 'Estudos', 'Saúde', 'Finanças'
  priority: 'Alta' | 'Média' | 'Baixa';
  due_date: string;     // ISO date string (YYYY-MM-DD) — coluna snake_case no banco
  completed: boolean;
  created_at: string;   // ISO date string — coluna snake_case no banco
}

export interface CategoryOption {
  id?: string;          // UUID — presente quando salvo no Supabase
  user_id?: string;
  name: string;
  color: string;        // Hex color
  bg_class: string;     // Tailwind class for badge background
  text_class: string;   // Tailwind class for badge text
}

export type ViewType = 'Tarefas' | 'Análises' | 'Calendário';
