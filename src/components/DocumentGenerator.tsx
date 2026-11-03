import React, { useState } from 'react';
import { OfficialDocument, StudentProfile, DocumentType } from '../types';
import { FileText, Bus, CheckCircle2, Award, Clock, Eye, Download, ShieldCheck, Sparkles } from 'lucide-react';

interface DocumentGeneratorProps {
  student: StudentProfile;
  issuedDocuments: OfficialDocument[];
  onIssueNewDocument: (type: DocumentType) => void;
  onPreviewDocument: (doc: OfficialDocument) => void;
}

export const DocumentGenerator: React.FC<DocumentGeneratorProps> = ({
  student,
  issuedDocuments,
  onIssueNewDocument,
  onPreviewDocument,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'declarations' | 'transport'>('all');
  const [issuingType, setIssuingType] = useState<string | null>(null);

  const documentTemplates = [
    {
      type: 'declaracao_matricula' as DocumentType,
      category: 'declarations',
      title: 'Declaração de Matrícula Ativa',
      subtitle: 'Comprova vínculo regular, turno, módulo e situação cadastral.',
      icon: FileText,
      instant: true,
      validity: '30 dias',
      purposes: 'Bancos, convênios médicos, trabalho, comprovante geral',
    },
    {
      type: 'passe_escolar_sptrans' as DocumentType,
      category: 'transport',
      title: 'Declaração para Passe Escolar (SPTrans / EMTU)',
      subtitle: 'Homologação para Bilhete Único do Estudante e Cartão TOP.',
      icon: Bus,
      instant: true,
      validity: 'Semestre vigente',
      purposes: 'SPTrans, EMTU, Metrô, CPTM, Cartão BOM/TOP',
    },
    {
      type: 'comprovante_frequencia' as DocumentType,
      category: 'declarations',
      title: 'Atestado de Frequência e Horários',
      subtitle: 'Atesta percentual de assiduidade escolar e grade horária semanal.',
      icon: Clock,
      instant: true,
      validity: '30 dias',
      purposes: 'Empresas empregadoras, programas de Jovem Aprendiz',
    },
    {
      type: 'historico_parcial' as DocumentType,
      category: 'declarations',
      title: 'Histórico Escolar Parcial',
      subtitle: 'Demonstrativo de componentes curriculares e menções (MB, B, R).',
      icon: Award,
      instant: true,
      validity: '90 dias',
      purposes: 'Processos seletivos, transferência, equivalência de matérias',
    },
    {
      type: 'conclusao_modulo' as DocumentType,
      category: 'declarations',
      title: 'Certificado de Qualificação Intermediária',
      subtitle: 'Comprovação de competências adquiridas nos módulos concluídos.',
      icon: ShieldCheck,
      instant: true,
      validity: 'Permanente',
      purposes: 'Currículo profissional, comprovação de competência técnica',
    },
  ];

  const filteredTemplates = documentTemplates.filter((t) => {
    if (selectedCategory === 'declarations') return t.category === 'declarations';
    if (selectedCategory === 'transport') return t.category === 'transport';
    return true;
  });

  const handleEmit = (type: DocumentType) => {
    setIssuingType(type);
    setTimeout(() => {
      onIssueNewDocument(type);
      setIssuingType(null);
    }, 400);
  };

  return (
    <div className="space-y-8">
      {/* Title & Introduction */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B31917] uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Emissão Digital Autenticada</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Documentos e Declarações Escolares
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Todos os documentos contêm carimbo eletrônico, QR Code e código verificador com fé pública.
            </p>
          </div>

          {/* Interactive filter tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs font-medium self-start md:self-auto">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Todos os Documentos
            </button>
            <button
              onClick={() => setSelectedCategory('declarations')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                selectedCategory === 'declarations'
                  ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Declarações
            </button>
            <button
              onClick={() => setSelectedCategory('transport')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                selectedCategory === 'transport'
                  ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Passe Escolar
            </button>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {filteredTemplates.map((template) => {
            const Icon = template.icon;
            const isProcessing = issuingType === template.type;

            return (
              <div
                key={template.type}
                className="bg-slate-50/70 hover:bg-slate-50 border border-slate-200 rounded-lg p-5 flex flex-col justify-between transition-all hover:border-slate-300 group"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-red-100 text-[#B31917] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded">
                      Emissão Instantânea
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#B31917] transition-colors">
                    {template.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                    {template.subtitle}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-200/80 text-[11px] text-slate-500 space-y-1">
                    <div>
                      <span className="font-medium text-slate-700">Validade:</span> {template.validity}
                    </div>
                    <div className="truncate">
                      <span className="font-medium text-slate-700">Usos:</span> {template.purposes}
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <button
                    disabled={isProcessing}
                    onClick={() => handleEmit(template.type)}
                    className="w-full flex items-center justify-center gap-1.5 bg-[#B31917] hover:bg-[#9B1513] text-white text-xs font-semibold py-2 px-3 rounded-md transition-colors shadow-2xs cursor-pointer"
                  >
                    {isProcessing ? (
                      <span className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Autenticando...
                      </span>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Emitir Agora</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Previously Issued Documents Table */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Documentos Emitidos Recentemente
            </h3>
            <p className="text-xs text-slate-500">
              Histórico de vias digitais autenticadas geradas para o seu prontuário
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500 font-mono">
            {issuedDocuments.length} documentos
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 bg-slate-50/50">
                <th className="py-2.5 px-3 font-semibold">Documento</th>
                <th className="py-2.5 px-3 font-semibold">Código Autenticador</th>
                <th className="py-2.5 px-3 font-semibold">Emissão</th>
                <th className="py-2.5 px-3 font-semibold">Validade</th>
                <th className="py-2.5 px-3 font-semibold text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {issuedDocuments.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-3">
                    <div className="font-semibold text-slate-900">{doc.title}</div>
                    <div className="text-[11px] text-slate-400">{doc.unitName}</div>
                  </td>
                  <td className="py-3 px-3 font-mono font-medium text-slate-700">
                    <span className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                      {doc.code}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-600 font-mono tabular-nums">
                    {doc.issueDate}
                  </td>
                  <td className="py-3 px-3 text-slate-600 font-mono tabular-nums">
                    {doc.validUntil}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => onPreviewDocument(doc)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#B31917] hover:text-[#8A0E0D] hover:underline px-2 py-1 rounded"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Visualizar / Imprimir</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
