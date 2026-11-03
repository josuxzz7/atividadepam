import React from 'react';
import { EtecLogo, CentroPaulaSouzaLogo, GovernoSpBadge } from './EtecLogos';
import { UserRole } from '../types';
import { User, ShieldCheck, FileCheck, Building2, ChevronDown } from 'lucide-react';
import { ETEC_UNITS } from '../data/mockData';

interface HeaderProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  selectedUnit: string;
  onUnitChange: (unitId: string) => void;
  onOpenQueueDisplay: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  onRoleChange,
  activeTab,
  onTabChange,
  selectedUnit,
  onUnitChange,
  onOpenQueueDisplay,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-2xs">
      {/* Top Institutional Stripe - Gov SP & Centro Paula Souza */}
      <div className="bg-slate-900 text-white text-[11px] px-4 sm:px-6 py-1.5 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-4">
          <GovernoSpBadge inverted={true} />
          <span className="hidden md:inline text-slate-500">|</span>
          <CentroPaulaSouzaLogo className="hidden md:inline-flex" inverted={true} />
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-400 hidden sm:inline">Unidade ETEC:</span>
          <div className="relative inline-flex items-center">
            <Building2 className="w-3.5 h-3.5 text-slate-400 absolute left-2 pointer-events-none" />
            <select
              value={selectedUnit}
              onChange={(e) => onUnitChange(e.target.value)}
              className="bg-slate-800 text-slate-100 text-[11px] font-medium pl-7 pr-6 py-1 rounded border border-slate-700 hover:border-slate-500 focus:outline-hidden focus:ring-1 focus:ring-red-500 cursor-pointer appearance-none"
            >
              {ETEC_UNITS.map((unit) => (
                <option key={unit.id} value={unit.id}>
                  {unit.name} ({unit.city})
                </option>
              ))}
            </select>
            <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 pointer-events-none" />
          </div>

          <button
            onClick={onOpenQueueDisplay}
            className="text-xs bg-red-950/80 hover:bg-red-900 text-red-200 border border-red-800/80 px-2.5 py-0.5 rounded transition-colors whitespace-nowrap"
            title="Abrir painel de chamada de senhas dos guichês da ETEC"
          >
            Painel TV Senhas
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-6">
        {/* Brand Zone */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onTabChange('overview')}
            className="text-left focus:outline-hidden group"
          >
            <EtecLogo className="h-9" />
          </button>
          <div className="hidden lg:block border-l border-slate-200 pl-3">
            <span className="block text-xs font-bold text-slate-800 tracking-tight">
              SAA · Sistema de Atendimento ao Aluno
            </span>
            <span className="block text-[10px] text-slate-500">
              Portal Acadêmico e Serviços Digitais
            </span>
          </div>
        </div>

        {/* Navigation Tabs - Role-specific */}
        {currentRole === 'student' && (
          <nav className="hidden md:flex items-center gap-1 sm:gap-2">
            {[
              { id: 'overview', label: 'Início' },
              { id: 'documents', label: 'Documentos Digitais' },
              { id: 'protocols', label: 'Requerimentos' },
              { id: 'appointments', label: 'Agendamentos' },
              { id: 'chat', label: 'Assistente ETEC' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#B31917] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        )}

        {/* Role Switcher Toolbar */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 text-xs font-medium">
            <button
              onClick={() => {
                onRoleChange('student');
                onTabChange('overview');
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                currentRole === 'student'
                  ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-3.5 h-3.5 text-[#B31917]" />
              <span className="hidden sm:inline">Aluno</span>
            </button>

            <button
              onClick={() => {
                onRoleChange('secretary');
                onTabChange('secretary_desk');
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                currentRole === 'secretary'
                  ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#B31917]" />
              <span className="hidden sm:inline">Secretaria</span>
            </button>

            <button
              onClick={() => {
                onRoleChange('validator');
                onTabChange('validator');
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                currentRole === 'validator'
                  ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden sm:inline">Validador</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
