import React, { useState } from 'react';
import { OfficialDocument } from '../types';
import { ShieldCheck, CheckCircle2, AlertTriangle, Search, Eye, ArrowRight } from 'lucide-react';
import { EtecLogo, CentroPaulaSouzaLogo, GovernoSpBadge } from './EtecLogos';

interface DocumentValidatorProps {
  documents: OfficialDocument[];
  initialCode?: string;
  onPreviewDocument: (doc: OfficialDocument) => void;
}

export const DocumentValidator: React.FC<DocumentValidatorProps> = ({
  documents,
  initialCode = '',
  onPreviewDocument,
}) => {
  const [codeQuery, setCodeQuery] = useState(initialCode);
  const [validatedDoc, setValidatedDoc] = useState<OfficialDocument | null>(
    documents.find((d) => d.code === initialCode) || null
  );
  const [hasSearched, setHasSearched] = useState(Boolean(initialCode));

  const handleValidate = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = codeQuery.trim().toUpperCase();
    const found = documents.find((d) => d.code.toUpperCase() === clean);
    setValidatedDoc(found || null);
    setHasSearched(true);
  };

  const handleSelectSample = (sampleCode: string) => {
    setCodeQuery(sampleCode);
    const found = documents.find((d) => d.code === sampleCode);
    setValidatedDoc(found || null);
    setHasSearched(true);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs text-center">
        <div className="flex justify-center mb-4">
          <EtecLogo className="h-10" />
        </div>
        <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#B31917] uppercase tracking-wider mb-1">
          <ShieldCheck className="w-4 h-4" />
          <span>Serviço Público de Verificação de Autenticidade</span>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
          Validador Oficial de Documentos Digitais
        </h2>
        <p className="text-xs text-slate-500 max-w-xl mx-auto mt-2 leading-relaxed">
          Valide a autenticidade de declarações de matrícula, atestados de frequência e históricos
          escolares emitidos pelas ETECs do Centro Estadual de Educação Tecnológica Paula Souza.
        </p>

        {/* Search Input */}
        <form onSubmit={handleValidate} className="mt-6 max-w-lg mx-auto flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Digite o código (ex: ETEC-SP-2025-A89F-4412)..."
              value={codeQuery}
              onChange={(e) => setCodeQuery(e.target.value)}
              className="w-full text-xs font-mono uppercase px-4 py-3 rounded-lg border border-slate-300 focus:outline-hidden focus:border-[#B31917] focus:ring-1 focus:ring-[#B31917]"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-3 text-xs font-bold text-white bg-[#B31917] hover:bg-[#9B1513] rounded-lg transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer whitespace-nowrap"
          >
            <Search className="w-4 h-4" />
            <span>Validar Documento</span>
          </button>
        </form>

        {/* Sample Codes for quick testing */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
          <span className="font-medium text-slate-700">Códigos de Exemplo:</span>
          {documents.slice(0, 3).map((d) => (
            <button
              key={d.id}
              onClick={() => handleSelectSample(d.code)}
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-mono text-[11px] px-2.5 py-1 rounded transition-colors"
            >
              {d.code}
            </button>
          ))}
        </div>
      </div>

      {/* Validation Result Box */}
      {hasSearched && (
        <div>
          {validatedDoc ? (
            <div className="bg-white border-2 border-emerald-500 rounded-xl p-6 sm:p-8 shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                      Documento Autêntico e Válido
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                      {validatedDoc.title}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => onPreviewDocument(validatedDoc)}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#B31917] bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors self-start sm:self-auto"
                >
                  <Eye className="w-4 h-4" />
                  <span>Visualizar Documento Original</span>
                </button>
              </div>

              {/* Verified Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 text-xs text-slate-700">
                <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                  <span className="text-slate-400 block text-[11px]">Estudante Certificado</span>
                  <strong className="text-slate-900 text-sm block mt-0.5">
                    {validatedDoc.studentName}
                  </strong>
                  <span className="text-slate-500 font-mono mt-1 block">
                    RM: {validatedDoc.studentRm} · CPF: {validatedDoc.studentCpf}
                  </span>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                  <span className="text-slate-400 block text-[11px]">Unidade de Ensino / Curso</span>
                  <strong className="text-slate-900 text-sm block mt-0.5">
                    {validatedDoc.unitName}
                  </strong>
                  <span className="text-slate-500 mt-1 block">
                    {validatedDoc.courseName} ({validatedDoc.period})
                  </span>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                  <span className="text-slate-400 block text-[11px]">Datas de Validade</span>
                  <div className="text-slate-800 mt-0.5 font-mono">
                    Emitido em: <strong>{validatedDoc.issueDate}</strong>
                  </div>
                  <div className="text-slate-800 font-mono">
                    Válido até: <strong className="text-emerald-700">{validatedDoc.validUntil}</strong>
                  </div>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                  <span className="text-slate-400 block text-[11px]">Assinatura e Órgão Emissor</span>
                  <div className="text-slate-900 font-semibold mt-0.5">
                    {validatedDoc.certifiedBy}
                  </div>
                  <div className="text-slate-400 font-mono text-[10px] mt-1 truncate">
                    Hash: {validatedDoc.digitalSignatureHash}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <GovernoSpBadge />
                  <span className="text-slate-400">·</span>
                  <span className="text-[11px]">Certificação Digital Centro Paula Souza</span>
                </div>
                <span className="font-mono text-emerald-700 font-semibold">
                  Status: REGULAR / ATIVO
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-white border-2 border-rose-300 rounded-xl p-8 shadow-xs text-center">
              <AlertTriangle className="w-10 h-10 text-rose-500 mx-auto mb-2" />
              <h3 className="text-base font-bold text-slate-900">
                Código Não Localizado ou Inválido
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
                Não encontramos nenhum documento emitido com o código "<strong>{codeQuery}</strong>".
                Certifique-se de digitar o código completo incluindo os hifens.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
