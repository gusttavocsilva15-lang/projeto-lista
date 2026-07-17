import React, { useState } from 'react';
import { CheckSquare, ArrowRight, Mail, Lock, UserPlus, LogIn, Loader2 } from 'lucide-react';
import { signIn, signUp } from '../services/supabaseTaskService';

interface LoginViewProps {
  onLogin: (email: string) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    setIsLoading(true);
    setError(null);
    setSuccessMsg(null);

    try {
      if (mode === 'login') {
        const userEmail = await signIn(email.trim(), password);
        onLogin(userEmail);
      } else {
        await signUp(email.trim(), password);
        setSuccessMsg('Conta criada! Verifique seu e-mail para confirmar o cadastro e depois faça login.');
        setMode('login');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro inesperado.';
      // Traduz mensagens comuns do Supabase
      if (msg.includes('Invalid login credentials')) setError('E-mail ou senha incorretos.');
      else if (msg.includes('Email not confirmed')) setError('E-mail não confirmado. Verifique sua caixa de entrada.');
      else if (msg.includes('User already registered')) setError('Este e-mail já está cadastrado. Faça login.');
      else if (msg.includes('Password should be at least')) setError('A senha deve ter pelo menos 6 caracteres.');
      else setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setMode(m => (m === 'login' ? 'signup' : 'login'));
    setError(null);
    setSuccessMsg(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="p-3 bg-teal-600 rounded-2xl text-white shadow-lg shadow-teal-100 flex items-center justify-center">
            <CheckSquare className="h-10 w-10" />
          </div>
        </div>

        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900 tracking-tight">
          {mode === 'login' ? 'Acesse o ' : 'Crie sua conta no '}
          <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">Taskly</span>
        </h2>
        <p className="mt-2 text-center text-sm text-slate-500">
          {mode === 'login'
            ? 'Gerencie suas tarefas com produtividade e estilo'
            : 'Organize sua vida em um só lugar'}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-white py-8 px-6 shadow-xl border border-slate-100 rounded-3xl sm:px-10">
          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* E-mail */}
            <div>
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                E-mail
              </label>
              <div className="relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="block w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition duration-200"
                />
              </div>
            </div>

            {/* Senha */}
            <div>
              <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Senha
              </label>
              <div className="relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  className="block w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition duration-200"
                />
              </div>
            </div>

            {/* Mensagem de erro */}
            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-sm text-rose-700 flex items-start gap-2">
                <span className="mt-0.5 shrink-0">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            {/* Mensagem de sucesso */}
            {successMsg && (
              <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl text-sm text-teal-700 flex items-start gap-2">
                <span className="mt-0.5 shrink-0">✅</span>
                <span>{successMsg}</span>
              </div>
            )}

            {/* Botão principal */}
            <button
              type="submit"
              disabled={!email.trim() || !password.trim() || isLoading}
              className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl text-sm font-bold text-white bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 shadow-md shadow-teal-100 transition duration-200 disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {mode === 'login' ? 'Entrando...' : 'Criando conta...'}
                </>
              ) : mode === 'login' ? (
                <>
                  <LogIn className="h-4 w-4" />
                  Entrar no App
                  <ArrowRight className="h-4 w-4" />
                </>
              ) : (
                <>
                  <UserPlus className="h-4 w-4" />
                  Criar Conta
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Alternar modo login/cadastro */}
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={toggleMode}
              className="text-sm text-teal-600 hover:text-teal-800 font-semibold transition duration-200"
            >
              {mode === 'login'
                ? 'Não tem conta? Cadastre-se grátis'
                : 'Já tem conta? Faça login'}
            </button>
          </div>

          {/* Features */}
          <div className="mt-6 border-t border-slate-100 pt-6">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 text-center">
              Recursos inclusos
            </h4>
            <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-slate-500">
              <div className="p-2 bg-slate-50 rounded-xl">
                <p className="font-semibold text-slate-700">📆 Calendário</p>
                <p className="mt-0.5 text-slate-400">Organize prazos</p>
              </div>
              <div className="p-2 bg-slate-50 rounded-xl">
                <p className="font-semibold text-slate-700">📊 Estatísticas</p>
                <p className="mt-0.5 text-slate-400">Métricas de foco</p>
              </div>
              <div className="p-2 bg-slate-50 rounded-xl">
                <p className="font-semibold text-slate-700">☁️ Nuvem</p>
                <p className="mt-0.5 text-slate-400">Dados seguros</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
