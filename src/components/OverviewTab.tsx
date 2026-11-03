import React from 'react';
import { StudentProfile, Protocol, Appointment, OfficialDocument } from '../types';
import { StudentProfileBanner } from './StudentProfileBanner';
import { 
  FileText, 
  Calendar, 
  MessageSquare, 
  ArrowRight, 
  AlertCircle, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Bus,
  ChevronRight,
  BookOpen
} from 'lucide-react';

interface OverviewTabProps {
  student: StudentProfile;
  protocols: Protocol[];
  appointments: Appointment[];
  documents: OfficialDocument[];
  onNavigateToTab: (tab: string) => void;
  onOpenDocumentModal: () => void;
  onOpenNewProtocolModal: () => void;
  onPreviewDocument: (doc: OfficialDocument) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  student,
  protocols,
  appointments,
  documents,
  onNavigateToTab,
  onOpenDocumentModal,
  onOpenNewProtocolModal,
  onPreviewDocument,
}) => {
  const activeProtocols = protocols.filter((p) => p.status === 'analise' || p.status === 'documentacao');
  const recentDoc = documents[0];

  return (
    <div className="space-y-6">
      {/* Student Hero Banner */}
      <StudentProfileBanner
        student={student}
        onOpenDocumentModal={onOpenDocumentModal}
        onOpenNewProtocolModal={onOpenNewProtocolModal}
        onNavigateToTab={onNavigateToTab}
      />

      {/* 3 Core Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Documentos Digitais */}
        <div
          onClick={() => onNavigateToTab('documents')}
          className="bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-xs transition-all hover:border-slate-300 cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-red-50 text-[#B31917] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#B31917] group-hover:translate-x-0.5 transition-all" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#B31917] transition-colors">
            Documentos & Declarações
          </h3>
          <p className="text-xs text-slate-500 mt-1 line-clamp-2">
            Emita atestados de matrícula, declaração para Bilhete Único SPTrans e comprovante de frequência.
          </p>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
            <span className="text-slate-400">Certificação Digital</span>
            <span className="text-emerald-700 font-semibold">Instantâneo</span>
          </div>
        </div>

        {/* Card 2: Requerimentos & Protocolos */}
        <div
          onClick={() => onNavigateToTab('protocols')}
          className="bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-xs transition-all hover:border-slate-300 cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-red-50 text-[#B31917] flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#B31917] group-hover:translate-x-0.5 transition-all" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#B31917] transition-colors">
            Requerimentos & Faltas
          </h3>
          <p className="text-xs text-slate-500 mt-1 line-clamp-2">
            Justifique faltas por atestado médico, solicite 2ª chamada de provas e assinatura de TCE.
          </p>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
            <span className="text-slate-400">Em análise:</span>
            <span className="font-mono font-bold text-amber-600 tabular-nums">
              {activeProtocols.length} solicitações
            </span>
          </div>
        </div>

        {/* Card 3: Agendamentos & Guichê */}
        <div
          onClick={() => onNavigateToTab('appointments')}
          className="bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-xs transition-all hover:border-slate-300 cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-red-50 text-[#B31917] flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#B31917] group-hover:translate-x-0.5 transition-all" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#B31917] transition-colors">
            Agendamento & Senhas
          </h3>
          <p className="text-xs text-slate-500 mt-1 line-clamp-2">
            Marque horário com a Secretaria, Coordenação ou Estágio para atendimento sem fila.
          </p>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
            <span className="text-slate-400">Atendimentos marcados:</span>
            <span className="font-mono font-bold text-slate-800 tabular-nums">
              {appointments.length} agendados
            </span>
          </div>
        </div>
      </div>

      {/* Split Grid: Recent Activity & Official ETEC Notices */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Recent Protocols & Last Issued Doc */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Protocols List */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Acompanhamento de Requerimentos Recentes
                </h3>
                <p className="text-xs text-slate-500">
                  Situação em tempo real das suas solicitações acadêmicas
                </p>
              </div>
              <button
                onClick={() => onNavigateToTab('protocols')}
                className="text-xs font-semibold text-[#B31917] hover:underline flex items-center gap-1"
              >
                <span>Ver todos</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {protocols.slice(0, 3).map((prot) => (
                <div
                  key={prot.id}
                  onClick={() => onNavigateToTab('protocols')}
                  className="p-3.5 rounded-lg border border-slate-100 bg-slate-50/70 hover:bg-slate-100/70 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-900">{prot.protocolNumber}</span>
                      <span className="text-slate-400">·</span>
                      <span className="font-semibold text-slate-800">{prot.title}</span>
                    </div>
                    <p className="text-slate-500 text-[11px] line-clamp-1">{prot.description}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                        prot.status === 'analise'
                          ? 'bg-amber-100 text-amber-800'
                          : prot.status === 'deferido'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {prot.status === 'analise'
                        ? 'Em Análise'
                        : prot.status === 'deferido'
                        ? 'Deferido'
                        : 'Concluído'}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono tabular-nums">
                      {prot.createdAt.split(' ')[0]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Document Re-download Card */}
          {recentDoc && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide">
                    Último Documento Emitido
                  </span>
                  <div className="text-xs font-bold text-slate-900 mt-0.5">{recentDoc.title}</div>
                  <div className="text-[11px] font-mono text-slate-500">
                    Cód: {recentDoc.code} · Emitido em {recentDoc.issueDate}
                  </div>
                </div>
              </div>

              <button
                onClick={() => onPreviewDocument(recentDoc)}
                className="px-3.5 py-2 text-xs font-semibold text-[#B31917] bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto"
              >
                Abrir Via Oficial
              </button>
            </div>
          )}
        </div>

        {/* Right 1 Col: Official Notices & Academic Calendar */}
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-slate-900 font-bold">
              <BookOpen className="w-4 h-4 text-[#B31917]" />
              <span>Mural de Avisos da Secretaria</span>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 space-y-1">
                <span className="text-[10px] font-bold text-[#B31917] uppercase tracking-wide">
                  Passe Escolar 2025
                </span>
                <p className="font-semibold text-slate-800 text-xs">
                  Homologação semestral SPTrans / EMTU
                </p>
                <p className="text-[11px] text-slate-500">
                  Emita sua declaração com QR Code no portal e acesse o site da SPTrans para liberação do benefício de estudante.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 space-y-1">
                <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wide">
                  Conselho de Classe
                </span>
                <p className="font-semibold text-slate-800 text-xs">
                  Fechamento das Menções do Módulo
                </p>
                <p className="text-[11px] text-slate-500">
                  Os prazos para solicitação de 2ª chamada e revisão de menção encerram-se 48h antes da reunião do conselho.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 space-y-1">
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide">
                  FETEPS · Feira Tecnológica
                </span>
                <p className="font-semibold text-slate-800 text-xs">
                  Inscrição de Projetos de TCC
                </p>
                <p className="text-[11px] text-slate-500">
                  Consulte as orientações com a Coordenação Pedagógica para submissão dos trabalhos inovadores.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
