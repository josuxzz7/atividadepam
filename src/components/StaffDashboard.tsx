import React, { useState } from 'react';
import { Protocol, ProtocolStatus, Appointment } from '../types';
import { 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Search, 
  MessageSquare, 
  Filter, 
  ArrowUpRight,
  Bell,
  Users,
  CheckCheck,
  FileCheck2
} from 'lucide-react';

interface StaffDashboardProps {
  protocols: Protocol[];
  onUpdateProtocolStatus: (id: string, newStatus: ProtocolStatus, feedback?: string) => void;
  onOpenQueueDisplay: () => void;
  unitName: string;
}

export const StaffDashboard: React.FC<StaffDashboardProps> = ({
  protocols,
  onUpdateProtocolStatus,
  onOpenQueueDisplay,
  unitName,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedProtocolForReview, setSelectedProtocolForReview] = useState<Protocol | null>(null);
  const [reviewFeedback, setReviewFeedback] = useState('');

  const pendingCount = protocols.filter((p) => p.status === 'analise').length;
  const deferredCount = protocols.filter((p) => p.status === 'deferido').length;
  const completedCount = protocols.filter((p) => p.status === 'concluido').length;

  const filteredProtocols = protocols.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.protocolNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.studentRm.includes(searchQuery);

    const matchesStatus = statusFilter === 'all' ? true : p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (protocol: Protocol) => {
    onUpdateProtocolStatus(
      protocol.id,
      'deferido',
      reviewFeedback || 'Requerimento analisado e deferido pela Secretaria Acadêmica. Registros atualizados no NSA.'
    );
    setSelectedProtocolForReview(null);
    setReviewFeedback('');
  };

  const handleReject = (protocol: Protocol) => {
    onUpdateProtocolStatus(
      protocol.id,
      'indeferido',
      reviewFeedback || 'Indeferido por não atendimento aos critérios do Regimento Comum das ETECs.'
    );
    setSelectedProtocolForReview(null);
    setReviewFeedback('');
  };

  const handleRequestDocs = (protocol: Protocol) => {
    onUpdateProtocolStatus(
      protocol.id,
      'documentacao',
      reviewFeedback || 'Favor anexar documento comprobatório complementar legível.'
    );
    setSelectedProtocolForReview(null);
    setReviewFeedback('');
  };

  return (
    <div className="space-y-6">
      {/* Staff Banner & Operational Metrics */}
      <div className="bg-slate-900 text-white rounded-xl p-6 shadow-xs border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-red-400 uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Painel de Gestão da Secretaria Acadêmica</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white">
              Atendimento e Triagem de Requerimentos
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {unitName} · Gestão de fluxos acadêmicos e despachos oficiais
            </p>
          </div>

          <button
            onClick={onOpenQueueDisplay}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#B31917] hover:bg-[#9B1513] rounded-lg transition-colors shadow-2xs self-start md:self-auto cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span>Abrir Painel de TV / Chamar Senha</span>
          </button>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 text-xs">
          <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800">
            <span className="text-slate-400 block font-medium">Requerimentos Pendentes</span>
            <span className="text-2xl font-bold text-amber-400 font-mono tabular-nums block mt-1">
              {pendingCount}
            </span>
            <span className="text-[10px] text-slate-500">Aguardando parecer</span>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800">
            <span className="text-slate-400 block font-medium">Deferidos no Semestre</span>
            <span className="text-2xl font-bold text-emerald-400 font-mono tabular-nums block mt-1">
              {deferredCount}
            </span>
            <span className="text-[10px] text-slate-500">Homologados no NSA</span>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800">
            <span className="text-slate-400 block font-medium">Tempo Médio de Resposta</span>
            <span className="text-2xl font-bold text-white font-mono tabular-nums block mt-1">
              1.4 dias
            </span>
            <span className="text-[10px] text-slate-500">Meta regulamentar: 5 dias</span>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800">
            <span className="text-slate-400 block font-medium">Guichês Ativos</span>
            <span className="text-2xl font-bold text-sky-400 font-mono tabular-nums block mt-1">
              4 / 4
            </span>
            <span className="text-[10px] text-slate-500">Secretaria & Coordenação</span>
          </div>
        </div>
      </div>

      {/* Protocols Queue Management Table */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Fila de Protocolos dos Estudantes
            </h3>
            <p className="text-xs text-slate-500">
              Selecione um requerimento para despachar, deferir ou solicitar complementação de documentos
            </p>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar por RM, nome ou nº..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-xs pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#B31917]"
              />
            </div>

            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg text-xs font-medium">
              <button
                onClick={() => setStatusFilter('all')}
                className={`px-2.5 py-1 rounded transition-colors ${
                  statusFilter === 'all' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600'
                }`}
              >
                Todos
              </button>
              <button
                onClick={() => setStatusFilter('analise')}
                className={`px-2.5 py-1 rounded transition-colors ${
                  statusFilter === 'analise' ? 'bg-amber-100 text-amber-900 font-bold' : 'text-slate-600'
                }`}
              >
                Pendentes
              </button>
              <button
                onClick={() => setStatusFilter('deferido')}
                className={`px-2.5 py-1 rounded transition-colors ${
                  statusFilter === 'deferido' ? 'bg-emerald-100 text-emerald-900 font-bold' : 'text-slate-600'
                }`}
              >
                Deferidos
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 bg-slate-50/50">
                <th className="py-2.5 px-3 font-semibold">Protocolo</th>
                <th className="py-2.5 px-3 font-semibold">Estudante</th>
                <th className="py-2.5 px-3 font-semibold">Assunto</th>
                <th className="py-2.5 px-3 font-semibold">Status</th>
                <th className="py-2.5 px-3 font-semibold">Data</th>
                <th className="py-2.5 px-3 font-semibold text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProtocols.map((protocol) => (
                <tr key={protocol.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-3 font-mono font-bold text-slate-900">
                    {protocol.protocolNumber}
                  </td>
                  <td className="py-3 px-3">
                    <div className="font-semibold text-slate-900">{protocol.studentName}</div>
                    <div className="text-[11px] text-slate-400 font-mono">RM: {protocol.studentRm}</div>
                  </td>
                  <td className="py-3 px-3">
                    <div className="font-semibold text-slate-800">{protocol.title}</div>
                    <div className="text-[11px] text-slate-500 truncate max-w-xs">
                      {protocol.description}
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold border ${
                        protocol.status === 'analise'
                          ? 'bg-amber-50 text-amber-800 border-amber-200'
                          : protocol.status === 'deferido'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-slate-100 text-slate-700 border-slate-300'
                      }`}
                    >
                      {protocol.status === 'analise'
                        ? 'Em Análise'
                        : protocol.status === 'deferido'
                        ? 'Deferido'
                        : 'Concluído'}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-500 tabular-nums">
                    {protocol.createdAt.split(' ')[0]}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => {
                        setSelectedProtocolForReview(protocol);
                        setReviewFeedback(protocol.responseFeedback || '');
                      }}
                      className="px-3 py-1 bg-slate-100 hover:bg-[#B31917] hover:text-white text-slate-700 font-semibold rounded transition-colors text-xs cursor-pointer"
                    >
                      Despachar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review Modal */}
      {selectedProtocolForReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-2xl max-w-xl w-full border border-slate-200 overflow-hidden">
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
              <div>
                <span className="font-mono text-xs text-red-400 font-bold">
                  {selectedProtocolForReview.protocolNumber}
                </span>
                <h3 className="text-base font-bold text-white">Despacho da Secretaria</h3>
              </div>
              <button
                onClick={() => setSelectedProtocolForReview(null)}
                className="text-slate-400 hover:text-white p-1 rounded"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <div className="font-semibold text-slate-900">
                  {selectedProtocolForReview.studentName} (RM: {selectedProtocolForReview.studentRm})
                </div>
                <div className="text-slate-500 mt-1">{selectedProtocolForReview.title}</div>
                <div className="text-slate-700 mt-2 bg-white p-2.5 rounded border border-slate-200">
                  {selectedProtocolForReview.description}
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Parecer / Despacho Oficial para o Estudante:
                </label>
                <textarea
                  rows={3}
                  value={reviewFeedback}
                  onChange={(e) => setReviewFeedback(e.target.value)}
                  placeholder="Ex: Deferido conforme normas regimentais ou documento registrado no NSA..."
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs focus:outline-hidden focus:border-[#B31917]"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center justify-end gap-2 border-t border-slate-100">
                <button
                  onClick={() => handleReject(selectedProtocolForReview)}
                  className="px-3 py-2 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors"
                >
                  Indeferir
                </button>

                <button
                  onClick={() => handleRequestDocs(selectedProtocolForReview)}
                  className="px-3 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors"
                >
                  Solicitar Documentos
                </button>

                <button
                  onClick={() => handleApprove(selectedProtocolForReview)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  <span>Deferir & Homologar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
