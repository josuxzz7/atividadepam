import React from 'react';
import { StudentProfile } from '../types';
import { Award, Calendar, Clock, CheckCircle2, FileText, PlusCircle, CalendarPlus } from 'lucide-react';

interface StudentProfileBannerProps {
  student: StudentProfile;
  onOpenDocumentModal: () => void;
  onOpenNewProtocolModal: () => void;
  onNavigateToTab: (tab: string) => void;
}

export const StudentProfileBanner: React.FC<StudentProfileBannerProps> = ({
  student,
  onOpenDocumentModal,
  onOpenNewProtocolModal,
  onNavigateToTab,
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs mb-8">
      {/* Top Banner Image with Subtle Overlay */}
      <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-slate-900">
        <img
          src="/src/assets/images/etec_campus_students_1793730941435.jpg"
          alt="Alunos ETEC em laboratório técnico de desenvolvimento"
          className="w-full h-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
        
        {/* Institutional Pill on Hero */}
        <div className="absolute top-4 left-4 sm:left-6 flex items-center gap-2 text-xs font-semibold text-white/90 bg-black/40 backdrop-blur-xs px-3 py-1 rounded border border-white/10">
          <span>{student.unit}</span>
          <span className="text-white/40">·</span>
          <span>Cód. {student.unitCode}</span>
        </div>

        {/* Student Name and Status on Banner Bottom */}
        <div className="absolute bottom-4 left-4 sm:left-6 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider font-bold text-red-400">
                {student.modality}
              </span>
              <span className="text-white/40">·</span>
              <span className="text-xs text-white/80">{student.period}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {student.name}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-medium px-2.5 py-1 rounded-md flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Matrícula {student.enrollmentStatus}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Student Details Grid & Quick Actions */}
      <div className="p-4 sm:p-6 bg-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Academic Meta Info */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-xs text-slate-600">
          <div>
            <span className="block text-slate-400 font-medium">Registro de Matrícula (RM)</span>
            <span className="text-sm font-bold font-mono text-slate-900 tabular-nums">
              {student.rm}
            </span>
          </div>

          <div>
            <span className="block text-slate-400 font-medium">Curso Técnico</span>
            <span className="text-sm font-semibold text-slate-900 truncate block">
              {student.course}
            </span>
          </div>

          <div>
            <span className="block text-slate-400 font-medium">Módulo Atual</span>
            <span className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#B31917]" />
              {student.currentModule}
            </span>
          </div>

          <div>
            <span className="block text-slate-400 font-medium">Frequência Global</span>
            <span className="text-sm font-bold text-emerald-700 font-mono tabular-nums flex items-center gap-1">
              <span>{student.attendanceRate}%</span>
              <span className="text-[10px] text-slate-400 font-normal font-sans">(Mín. 75%)</span>
            </span>
          </div>
        </div>

        {/* Primary Student Fast CTAs */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
          <button
            onClick={onOpenDocumentModal}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#B31917] hover:bg-[#9B1513] rounded-lg transition-colors shadow-2xs whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Emitir Declaração</span>
          </button>

          <button
            onClick={onOpenNewProtocolModal}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap border border-slate-200"
          >
            <PlusCircle className="w-3.5 h-3.5 text-[#B31917]" />
            <span>Novo Requerimento</span>
          </button>

          <button
            onClick={() => onNavigateToTab('appointments')}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap border border-slate-300"
          >
            <CalendarPlus className="w-3.5 h-3.5 text-slate-500" />
            <span>Agendar Atendimento</span>
          </button>
        </div>
      </div>
    </div>
  );
};
