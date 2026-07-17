import React from 'react';
import type { ViewType } from '../types';
import { CheckSquare, BarChart2, Calendar, LogOut, User } from 'lucide-react';

interface NavbarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  username: string;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onViewChange,
  username,
  onLogout
}) => {
  const menuItems = [
    { id: 'Tarefas' as ViewType, label: 'Tarefas', icon: CheckSquare },
    { id: 'Análises' as ViewType, label: 'Análises', icon: BarChart2 },
    { id: 'Calendário' as ViewType, label: 'Calendário', icon: Calendar }
  ];

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo e Título */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="p-2 bg-teal-600 rounded-lg text-white shadow-md shadow-teal-100">
                <CheckSquare className="h-6 w-6" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                Taskly
              </span>
            </div>
            
            {/* Navegação Desktop */}
            <div className="hidden md:ml-8 md:flex md:space-x-1">
              {menuItems.map(item => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onViewChange(item.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-teal-50 text-teal-700 font-semibold'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? 'text-teal-600' : 'text-slate-400'}`} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Perfil de Usuário e Logout */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-full border border-slate-100">
              <div className="h-6 w-6 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-xs font-bold">
                {username ? username.charAt(0).toUpperCase() : <User className="h-3.5 w-3.5" />}
              </div>
              <span className="hidden sm:inline text-xs font-semibold text-slate-700 truncate max-w-[100px]">
                {username}
              </span>
            </div>

            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-all duration-200"
              title="Sair do aplicativo"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>

        {/* Navegação Mobile (Barra inferior em telas pequenas para melhor UX) */}
        <div className="md:hidden flex justify-around py-2 border-t border-slate-100 -mx-4 px-4 bg-white">
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'text-teal-600'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
