import React, { useState } from 'react';
import { OfficialDocument } from '../types';
import { EtecLogo, CentroPaulaSouzaLogo, GovernoSpBadge } from './EtecLogos';
import { Printer, Copy, Check, Download, ShieldCheck, X } from 'lucide-react';

interface DocumentPreviewModalProps {
  document: OfficialDocument | null;
  isOpen: boolean;
  onClose: () => void;
  onValidateCode?: (code: string) => void;
}

export const DocumentPreviewModal: React.FC<DocumentPreviewModalProps> = ({
  document,
  isOpen,
  onClose,
  onValidateCode,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !document) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(document.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-xl shadow-2xl overflow-hidden my-8 border border-slate-200">
        {/* Top Control Bar */}
        <div className="bg-slate-900 text-white px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-semibold tracking-wide uppercase">
              Documento Oficial com Certificação Digital
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyCode}
              className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded flex items-center gap-1.5 transition-colors"
              title="Copiar código autenticador"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copiado!' : 'Copiar Código'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="text-xs bg-[#B31917] hover:bg-[#9B1513] text-white px-3.5 py-1.5 rounded font-medium flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir / Salvar PDF</span>
            </button>

            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800 transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Sheet (A4-styled container) */}
        <div id="printable-document" className="p-8 sm:p-12 text-slate-800 font-sans text-sm bg-white relative">
          {/* Subtle Watermark */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none">
            <span className="text-9xl font-black rotate-[-30deg] uppercase text-slate-900">
              CENTRO PAULA SOUZA
            </span>
          </div>

          {/* Institutional Header */}
          <div className="border-b-2 border-slate-900 pb-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <GovernoSpBadge />
              <CentroPaulaSouzaLogo />
              <EtecLogo variant="compact" />
            </div>

            <div className="text-center space-y-0.5">
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest">
                Governo do Estado de São Paulo
              </h2>
              <h3 className="text-xs font-semibold text-slate-700 uppercase">
                Secretaria de Ciência, Tecnologia e Inovação
              </h3>
              <p className="text-xs font-medium text-slate-600">
                Centro Estadual de Educação Tecnológica Paula Souza
              </p>
              <p className="text-sm font-bold text-[#B31917] uppercase pt-1">
                {document.unitName}
              </p>
            </div>
          </div>

          {/* Document Title */}
          <div className="text-center my-8">
            <h1 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-slate-900 border-b border-slate-200 pb-2 inline-block">
              {document.title}
            </h1>
          </div>

          {/* Declaration Body Text */}
          <div className="space-y-4 text-justify leading-relaxed text-slate-800 text-sm">
            <p>
              A Diretoria da <strong>{document.unitName}</strong>, mantida pelo{' '}
              <strong>Centro Estadual de Educação Tecnológica Paula Souza - CEETEPS</strong>,
              certifica para os devidos fins que o(a) estudante:
            </p>

            {/* Student Data Box */}
            <div className="bg-slate-50 border border-slate-200 rounded p-4 text-xs space-y-2 font-mono">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <span className="text-slate-500 font-sans">Nome do Aluno:</span>{' '}
                  <strong className="text-slate-900 font-sans">{document.studentName}</strong>
                </div>
                <div>
                  <span className="text-slate-500 font-sans">Registro de Matrícula (RM):</span>{' '}
                  <strong className="text-slate-900">{document.studentRm}</strong>
                </div>
                <div>
                  <span className="text-slate-500 font-sans">CPF:</span>{' '}
                  <strong className="text-slate-900">{document.studentCpf}</strong>
                </div>
                <div>
                  <span className="text-slate-500 font-sans">RG:</span>{' '}
                  <strong className="text-slate-900">{document.studentRg}</strong>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <span className="text-slate-500 font-sans">Curso Técnico:</span>{' '}
                  <strong className="text-slate-900 font-sans">{document.courseName}</strong>
                </div>
                <div>
                  <span className="text-slate-500 font-sans">Período / Turno:</span>{' '}
                  <strong className="text-slate-900 font-sans">{document.period}</strong>
                </div>
                <div>
                  <span className="text-slate-500 font-sans">Semestre Letivo:</span>{' '}
                  <strong className="text-slate-900 font-sans">{document.semester}</strong>
                </div>
                <div>
                  <span className="text-slate-500 font-sans">Frequência Registrada:</span>{' '}
                  <strong className="text-emerald-700 font-bold">{document.averageAttendance}%</strong>
                </div>
              </div>
            </div>

            <p>
              Encontra-se devidamente <strong>MATRICULADO(A) E COM FREQUÊNCIA REGULAR</strong>{' '}
              no presente semestre letivo, cumprindo integralmente as normas pedagógicas e regimentais
              do Centro Paula Souza.
            </p>

            {document.type === 'passe_escolar_sptrans' && (
              <p className="bg-amber-50 border-l-2 border-amber-600 p-3 text-xs text-amber-900">
                <strong>Observação para Concessão de Benefício Tarifário:</strong> Os dados acadêmicos
                e cadastrais do estudante foram devidamente homologados junto aos sistemas da SPTrans,
                EMTU e Secretaria dos Transportes Metropolitanos do Estado de São Paulo para requisição
                do Bilhete Único do Estudante / Cartão TOP.
              </p>
            )}

            <p className="text-xs text-slate-500 pt-2">
              Por ser a expressão da verdade, é expedida a presente declaração em meio digital,
              assumindo plena validade jurídica nos termos da Lei Federal nº 14.063/2020 e Instruções
              Normativas do Centro Paula Souza.
            </p>
          </div>

          {/* Location and Date */}
          <div className="mt-8 text-right text-xs text-slate-700">
            <span>São Paulo, {document.issueDate}.</span>
          </div>

          {/* Signatures & Digital Stamp */}
          <div className="mt-10 pt-6 border-t border-slate-300 grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
            {/* Digital Stamp with Hash & QR */}
            <div className="flex items-center gap-4 bg-slate-50 p-3 rounded border border-slate-200">
              {/* Dynamic SVG QR Code Simulation */}
              <div className="w-16 h-16 bg-white p-1 border border-slate-300 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900 fill-current">
                  {/* Outer positioning patterns */}
                  <rect x="5" y="5" width="26" height="26" rx="2" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="13" y="13" width="10" height="10" fill="currentColor" />
                  <rect x="69" y="5" width="26" height="26" rx="2" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="77" y="13" width="10" height="10" fill="currentColor" />
                  <rect x="5" y="69" width="26" height="26" rx="2" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="13" y="77" width="10" height="10" fill="currentColor" />
                  {/* Data matrix dots */}
                  <rect x="42" y="8" width="8" height="8" fill="currentColor" />
                  <rect x="56" y="18" width="8" height="8" fill="currentColor" />
                  <rect x="40" y="32" width="20" height="8" fill="currentColor" />
                  <rect x="18" y="45" width="8" height="8" fill="currentColor" />
                  <rect x="36" y="50" width="12" height="12" fill="currentColor" />
                  <rect x="60" y="45" width="16" height="8" fill="currentColor" />
                  <rect x="80" y="40" width="8" height="16" fill="currentColor" />
                  <rect x="45" y="70" width="8" height="20" fill="currentColor" />
                  <rect x="65" y="68" width="16" height="8" fill="currentColor" />
                  <rect x="75" y="82" width="10" height="10" fill="currentColor" />
                </svg>
              </div>

              <div className="text-[11px] space-y-1">
                <div className="text-[#B31917] font-bold uppercase tracking-wider text-[10px]">
                  Autenticação Digital ETEC
                </div>
                <div className="font-mono text-slate-900 font-bold text-xs select-all">
                  {document.code}
                </div>
                <div className="text-slate-500 text-[10px]">
                  Válido até: <strong>{document.validUntil}</strong>
                </div>
              </div>
            </div>

            {/* Electronic Officer Signature */}
            <div className="text-center sm:text-right text-xs">
              <div className="font-semibold text-slate-900">{document.certifiedBy}</div>
              <div className="text-slate-500 text-[11px]">Diretoria de Serviços Acadêmicos</div>
              <div className="text-[10px] text-slate-400 font-mono mt-1 truncate">
                Hash: {document.digitalSignatureHash}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            Para validar este documento acerte no portal:{' '}
            <button
              onClick={() => {
                if (onValidateCode) onValidateCode(document.code);
                onClose();
              }}
              className="text-[#B31917] font-semibold hover:underline"
            >
              Validador de Autenticidade
            </button>
          </div>
          <button
            onClick={onClose}
            className="text-slate-700 hover:text-slate-900 font-medium px-4 py-1.5 rounded hover:bg-slate-200 transition-colors"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
