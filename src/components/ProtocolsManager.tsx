import React, { useState } from 'react';
import { Protocol, ProtocolCategory, ProtocolStatus } from '../types';
import { 
  PlusCircle, 
  Search, 
  FileText, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Paperclip, 
  X, 
  Upload, 
  Send, 
  MessageSquare,
  ChevronRight,
  Filter
} from 'lucide-react';

interface ProtocolsManagerProps {
  protocols: Protocol[];
  onAddProtocol: (newProtocol: Omit<Protocol, 'id' | 'protocolNumber' | 'createdAt' | 'updatedAt' | 'status'>) => void;
  isCreateModalOpen: boolean;
  setIsCreateModalOpen: (open: boolean) => void;
}

export const ProtocolsManager: React.FC<ProtocolsManagerProps> = ({
  protocols,
  onAddProtocol,
  isCreateModalOpen,
  setIsCreateModalOpen,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [selectedProtocol, setSelectedProtocol] = useState<Protocol | null>(null);

  // New Protocol Form State
  const [newCategory, setNewCategory] = useState<ProtocolCategory>('justificativa_falta');
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newPriority, setNewPriority] = useState<'normal' | 'urgente'>('normal');
  const [mockFiles, setMockFiles] = useState<string[]>([]);
  const [fileInputName, setFileInputName] = useState('');

  const statusConfig: Record<ProtocolStatus, { label: string; bg: string; text: string; icon: any }> = {
    analise: { label: 'Em Análise', bg: 'bg-amber-50 border-amber-200', text: 'text-amber-800', icon: Clock },
    documentacao: { label: 'Aguardando Documento', bg: 'bg-blue-50 border-blue-200', text: 'text-blue-800', icon: AlertCircle },
    deferido: { label: 'Deferido', bg: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-800', icon: CheckCircle2 },
    indeferido: { label: 'Indeferido', bg: 'bg-rose-50 border-rose-200', text: 'text-rose-800', icon: AlertCircle },
    concluido: { label: 'Concluído', bg: 'bg-slate-100 border-slate-300', text: 'text-slate-700', icon: CheckCircle2 },
  };

  const categoryLabels: Record<ProtocolCategory, string> = {
    justificativa_falta: 'Justificativa de Faltas',
    segunda_chamada: 'Segunda Chamada de Avaliação',
    aproveitamento_estudos: 'Aproveitamento de Estudos',
    passe_escolar: 'Passe Escolar / SPTrans / EMTU',
    trancamento_matricula: 'Trancamento de Matrícula',
    mudanca_turma: 'Mudança de Período / Turma',
    revisao_mencao: 'Revisão de Menção Acadêmica',
    termo_estagio: 'Termo de Estágio (TCE)',
    outro: 'Outro Requerimento',
  };

  const filteredProtocols = protocols.filter((prot) => {
    const matchesSearch = 
      prot.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prot.protocolNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prot.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = 
      selectedStatusFilter === 'all' ? true : prot.status === selectedStatusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleAddMockFile = () => {
    if (fileInputName.trim()) {
      setMockFiles([...mockFiles, fileInputName.trim()]);
      setFileInputName('');
    }
  };

  const handleSubmitNewProtocol = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDescription.trim()) return;

    onAddProtocol({
      category: newCategory,
      title: newTitle,
      studentName: 'Lucas Gabriel de Oliveira',
      studentRm: '2024.1.0842',
      studentCourse: 'Técnico em Desenvolvimento de Sistemas',
      description: newDescription,
      documentsAttached: mockFiles.length > 0 ? mockFiles : undefined,
      priority: newPriority,
    });

    // Reset and close
    setNewTitle('');
    setNewDescription('');
    setMockFiles([]);
    setIsCreateModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-[#B31917] uppercase tracking-wider block mb-1">
              Secretaria Digital ETEC
            </span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Requerimentos e Protocolos Acadêmicos
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Acompanhe suas solicitações regimentais ou abra um novo processo com protocolo oficial
            </p>
          </div>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#B31917] hover:bg-[#9B1513] rounded-lg transition-colors shadow-2xs whitespace-nowrap self-start sm:self-auto"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Abrir Novo Requerimento</span>
          </button>
        </div>

        {/* Search & Filters */}
        <div className="mt-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por protocolo, título ou assunto..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs pl-9 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#B31917] focus:ring-1 focus:ring-[#B31917]"
            />
          </div>

          {/* Status Filter Buttons */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0 text-xs font-medium">
            <button
              onClick={() => setSelectedStatusFilter('all')}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                selectedStatusFilter === 'all'
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Todos ({protocols.length})
            </button>
            <button
              onClick={() => setSelectedStatusFilter('analise')}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                selectedStatusFilter === 'analise'
                  ? 'bg-amber-100 text-amber-900 font-semibold border border-amber-300'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Em Análise
            </button>
            <button
              onClick={() => setSelectedStatusFilter('deferido')}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                selectedStatusFilter === 'deferido'
                  ? 'bg-emerald-100 text-emerald-900 font-semibold border border-emerald-300'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Deferidos
            </button>
            <button
              onClick={() => setSelectedStatusFilter('concluido')}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                selectedStatusFilter === 'concluido'
                  ? 'bg-slate-200 text-slate-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Concluídos
            </button>
          </div>
        </div>
      </div>

      {/* Protocols List */}
      <div className="space-y-3">
        {filteredProtocols.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-500">
            <FileText className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-700">Nenhum protocolo encontrado</p>
            <p className="text-xs text-slate-400 mt-1">
              Tente redefinir os filtros de busca ou abra uma nova solicitação para a Secretaria.
            </p>
          </div>
        ) : (
          filteredProtocols.map((protocol) => {
            const status = statusConfig[protocol.status];
            const StatusIcon = status.icon;

            return (
              <div
                key={protocol.id}
                onClick={() => setSelectedProtocol(protocol)}
                className="bg-white hover:bg-slate-50/80 border border-slate-200 rounded-xl p-5 transition-all shadow-2xs hover:shadow-xs cursor-pointer group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-red-50 text-[#B31917] border border-red-100 flex items-center justify-center shrink-0 mt-0.5">
                      <FileText className="w-5 h-5" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-mono text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                          {protocol.protocolNumber}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">
                          {categoryLabels[protocol.category]}
                        </span>
                        {protocol.priority === 'urgente' && (
                          <span className="text-[10px] uppercase font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded border border-red-200">
                            Urgente
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#B31917] transition-colors">
                        {protocol.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                        {protocol.description}
                      </p>
                    </div>
                  </div>

                  {/* Status & Date */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border ${status.bg} ${status.text}`}>
                      <StatusIcon className="w-3.5 h-3.5" />
                      <span>{status.label}</span>
                    </span>

                    <span className="text-[11px] text-slate-400 font-mono tabular-nums">
                      Aberto em {protocol.createdAt.split(' ')[0]}
                    </span>
                  </div>
                </div>

                {protocol.responseFeedback && (
                  <div className="mt-3 pt-3 border-t border-slate-100 text-xs bg-slate-50/80 rounded p-2.5 flex items-start gap-2">
                    <MessageSquare className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-700">Despacho da Secretaria:</span>{' '}
                      <span className="text-slate-600">{protocol.responseFeedback}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Protocol Details Modal */}
      {selectedProtocol && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-2xl max-w-xl w-full border border-slate-200 overflow-hidden">
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
              <div>
                <span className="font-mono text-xs text-red-400 font-bold block">
                  {selectedProtocol.protocolNumber}
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">
                  Detalhes do Requerimento
                </h3>
              </div>
              <button
                onClick={() => setSelectedProtocol(null)}
                className="text-slate-400 hover:text-white p-1 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <span className="text-slate-400 block">Tipo do Requerimento</span>
                  <span className="font-semibold text-slate-800 text-sm">
                    {categoryLabels[selectedProtocol.category]}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-right">Situação Atual</span>
                  <span className={`inline-flex items-center gap-1 font-semibold px-2 py-0.5 rounded text-xs border ${statusConfig[selectedProtocol.status].bg} ${statusConfig[selectedProtocol.status].text}`}>
                    {statusConfig[selectedProtocol.status].label}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-slate-400 block mb-1">Título da Solicitação</span>
                <p className="font-semibold text-slate-900 text-sm">{selectedProtocol.title}</p>
              </div>

              <div>
                <span className="text-slate-400 block mb-1">Descrição e Justificativa</span>
                <div className="bg-slate-50 p-3 rounded border border-slate-200 text-slate-700 leading-relaxed">
                  {selectedProtocol.description}
                </div>
              </div>

              {selectedProtocol.documentsAttached && selectedProtocol.documentsAttached.length > 0 && (
                <div>
                  <span className="text-slate-400 block mb-1">Documentos Anexados</span>
                  <div className="space-y-1.5">
                    {selectedProtocol.documentsAttached.map((file, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded border border-slate-200 font-mono text-[11px] text-slate-700">
                        <Paperclip className="w-3.5 h-3.5 text-[#B31917]" />
                        <span>{file}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedProtocol.responseFeedback && (
                <div>
                  <span className="text-slate-400 block mb-1">Parecer / Resposta da Secretaria</span>
                  <div className="bg-emerald-50/80 border border-emerald-200 p-3 rounded text-emerald-900">
                    <p className="leading-relaxed font-medium">{selectedProtocol.responseFeedback}</p>
                    {selectedProtocol.assignedTo && (
                      <span className="block mt-2 text-[10px] text-emerald-700 font-sans">
                        Atendido por: {selectedProtocol.assignedTo}
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div className="pt-2 text-[11px] text-slate-400 flex justify-between">
                <span>Criado em: {selectedProtocol.createdAt}</span>
                <span>Última atualização: {selectedProtocol.updatedAt}</span>
              </div>
            </div>

            <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 text-right">
              <button
                onClick={() => setSelectedProtocol(null)}
                className="text-xs font-semibold px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Protocol Modal Form */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl max-w-xl w-full border border-slate-200 overflow-hidden my-8">
            <div className="bg-[#B31917] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                <h3 className="text-base font-bold">Novo Requerimento Acadêmico</h3>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitNewProtocol} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Categoria do Requerimento *
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as ProtocolCategory)}
                  className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-hidden focus:border-[#B31917] focus:ring-1 focus:ring-[#B31917] bg-white font-medium"
                >
                  <option value="justificativa_falta">Justificativa de Faltas (Atestado Médico / Convocação)</option>
                  <option value="segunda_chamada">Segunda Chamada de Avaliação / Prova</option>
                  <option value="aproveitamento_estudos">Aproveitamento de Estudos / Equivalência</option>
                  <option value="termo_estagio">Assinatura de Termo de Estágio (TCE)</option>
                  <option value="passe_escolar">Passe Escolar / SPTrans / EMTU</option>
                  <option value="mudanca_turma">Mudança de Turma ou Período</option>
                  <option value="revisao_mencao">Revisão de Menção Acadêmica</option>
                  <option value="trancamento_matricula">Trancamento / Cancelamento de Matrícula</option>
                  <option value="outro">Outro Requerimento Administrativo</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Título Resumido da Solicitação *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Atestado médico de 2 dias ou Solicitação de 2ª chamada"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-hidden focus:border-[#B31917] focus:ring-1 focus:ring-[#B31917]"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Justificativa e Detalhamento dos Fatos *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Descreva claramente o motivo do requerimento, datas de ocorrência, disciplina ou empresa envolvida..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-hidden focus:border-[#B31917] focus:ring-1 focus:ring-[#B31917]"
                />
              </div>

              {/* Mock Attachments */}
              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Anexar Comprovantes (Atestado, Certificado, TCE em PDF/JPG)
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="Nome do arquivo (ex: atestado_medico.pdf)"
                    value={fileInputName}
                    onChange={(e) => setFileInputName(e.target.value)}
                    className="flex-1 text-xs p-2 rounded-lg border border-slate-300 focus:outline-hidden focus:border-[#B31917]"
                  />
                  <button
                    type="button"
                    onClick={handleAddMockFile}
                    className="px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg text-slate-700 flex items-center gap-1"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Anexar</span>
                  </button>
                </div>

                {mockFiles.length > 0 && (
                  <div className="space-y-1 mt-2">
                    {mockFiles.map((f, i) => (
                      <div key={i} className="flex items-center justify-between bg-slate-100 px-3 py-1.5 rounded text-xs text-slate-700">
                        <span className="font-mono">{f}</span>
                        <button
                          type="button"
                          onClick={() => setMockFiles(mockFiles.filter((_, idx) => idx !== i))}
                          className="text-slate-400 hover:text-red-600"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4 pt-1">
                <span className="font-semibold text-slate-700">Prioridade:</span>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="priority"
                    checked={newPriority === 'normal'}
                    onChange={() => setNewPriority('normal')}
                    className="text-[#B31917] focus:ring-[#B31917]"
                  />
                  <span>Normal (Até 5 dias úteis)</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="priority"
                    checked={newPriority === 'urgente'}
                    onChange={() => setNewPriority('urgente')}
                    className="text-[#B31917] focus:ring-[#B31917]"
                  />
                  <span className="text-red-700 font-semibold">Urgente (Prazo regulamentar)</span>
                </label>
              </div>

              {/* Term of Truth */}
              <div className="bg-slate-50 p-3 rounded border border-slate-200 text-[11px] text-slate-500">
                Declaro sob as penas da lei que todas as informações prestadas e documentos anexados são autênticos e correspondem à verdade, ciente das normas regimentais do Centro Estadual de Educação Tecnológica Paula Souza.
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-lg"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#B31917] hover:bg-[#9B1513] rounded-lg transition-colors shadow-2xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Protocolar Requerimento</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
