import React, { useState } from 'react';
import { UserRole, Protocol, OfficialDocument, Appointment, DocumentType } from './types';
import { 
  INITIAL_STUDENT, 
  INITIAL_PROTOCOLS, 
  INITIAL_DOCUMENTS, 
  INITIAL_APPOINTMENTS, 
  ETEC_UNITS 
} from './data/mockData';
import { Header } from './components/Header';
import { OverviewTab } from './components/OverviewTab';
import { DocumentGenerator } from './components/DocumentGenerator';
import { DocumentPreviewModal } from './components/DocumentPreviewModal';
import { ProtocolsManager } from './components/ProtocolsManager';
import { AppointmentsScheduler } from './components/AppointmentsScheduler';
import { VirtualAssistantChat } from './components/VirtualAssistantChat';
import { StaffDashboard } from './components/StaffDashboard';
import { DocumentValidator } from './components/DocumentValidator';
import { QueueDisplayModal } from './components/QueueDisplayModal';
import { EtecLogo, CentroPaulaSouzaLogo, GovernoSpBadge } from './components/EtecLogos';

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>('student');
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedUnitId, setSelectedUnitId] = useState('etec-sp');

  // App Data States
  const [student, setStudent] = useState(INITIAL_STUDENT);
  const [protocols, setProtocols] = useState<Protocol[]>(INITIAL_PROTOCOLS);
  const [documents, setDocuments] = useState<OfficialDocument[]>(INITIAL_DOCUMENTS);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);

  // Modals & Viewers
  const [selectedDocumentForPreview, setSelectedDocumentForPreview] = useState<OfficialDocument | null>(null);
  const [isDocumentPreviewOpen, setIsDocumentPreviewOpen] = useState(false);
  const [isQueueDisplayOpen, setIsQueueDisplayOpen] = useState(false);
  const [isNewProtocolModalOpen, setIsNewProtocolModalOpen] = useState(false);
  const [validatorTargetCode, setValidatorTargetCode] = useState('');

  const currentUnit = ETEC_UNITS.find((u) => u.id === selectedUnitId) || ETEC_UNITS[0];

  // Handlers
  const handleIssueNewDocument = (type: DocumentType) => {
    const titles: Record<DocumentType, string> = {
      declaracao_matricula: 'Declaração de Matrícula Ativa e Frequência Regular',
      passe_escolar_sptrans: 'Comprovante para Solicitação de Passe Escolar (SPTrans / EMTU)',
      passe_escolar_emtu: 'Declaração para Concessão de Passe Metropolitano (EMTU / TOP)',
      historico_parcial: 'Histórico Escolar Parcial com Menções Acadêmicas',
      conclusao_modulo: 'Certificado de Qualificação Técnica de Módulo',
      comprovante_frequencia: 'Atestado de Assiduidade e Grade Horária Semanal',
    };

    const randomSuffix = Math.floor(1000 + Math.random() * 9000).toString(16).toUpperCase();
    const newDoc: OfficialDocument = {
      id: `doc-${Date.now()}`,
      code: `ETEC-SP-2025-${randomSuffix}-9912`,
      type,
      title: titles[type] || 'Declaração Acadêmica Oficial',
      issueDate: new Date().toLocaleDateString('pt-BR'),
      validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR'),
      studentName: student.name,
      studentRm: student.rm,
      studentCpf: student.cpf,
      studentRg: student.rg,
      unitName: currentUnit.name,
      courseName: student.course,
      period: student.period,
      semester: '2º Semestre / 2025',
      averageAttendance: student.attendanceRate,
      digitalSignatureHash: Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
      certifiedBy: 'Helena Duarte - Diretora de Serviços Acadêmicos (MASP 184.992-0)',
    };

    setDocuments([newDoc, ...documents]);
    setSelectedDocumentForPreview(newDoc);
    setIsDocumentPreviewOpen(true);
  };

  const handleAddProtocol = (
    newProtocolData: Omit<Protocol, 'id' | 'protocolNumber' | 'createdAt' | 'updatedAt' | 'status'>
  ) => {
    const newNumber = `PROT-2025-0${Math.floor(600 + Math.random() * 399)}`;
    const now = new Date();
    const formattedDate = `${now.toLocaleDateString('pt-BR')} ${now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;

    const created: Protocol = {
      ...newProtocolData,
      id: `prot-${Date.now()}`,
      protocolNumber: newNumber,
      createdAt: formattedDate,
      updatedAt: formattedDate,
      status: 'analise',
      assignedTo: 'Triagem da Secretaria Acadêmica',
    };

    setProtocols([created, ...protocols]);
  };

  const handleUpdateProtocolStatus = (id: string, newStatus: any, feedback?: string) => {
    setProtocols((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          return {
            ...p,
            status: newStatus,
            responseFeedback: feedback || p.responseFeedback,
            updatedAt: `${new Date().toLocaleDateString('pt-BR')} ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`,
          };
        }
        return p;
      })
    );
  };

  const handleAddAppointment = (
    appointmentData: Omit<Appointment, 'id' | 'ticketNumber' | 'status'>
  ) => {
    const prefix = appointmentData.sector === 'secretaria' ? 'SEC' : appointmentData.sector === 'coordenacao' ? 'CRD' : 'EST';
    const num = Math.floor(10 + Math.random() * 89);
    const newApp: Appointment = {
      ...appointmentData,
      id: `app-${Date.now()}`,
      ticketNumber: `${prefix}-0${num}`,
      status: 'agendado',
      deskNumber: Math.floor(1 + Math.random() * 4),
    };
    setAppointments([newApp, ...appointments]);
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };

  const handleOpenValidatorWithCode = (code: string) => {
    setValidatorTargetCode(code);
    setCurrentRole('validator');
    setActiveTab('validator');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Official Header */}
      <Header
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        selectedUnit={selectedUnitId}
        onUnitChange={setSelectedUnitId}
        onOpenQueueDisplay={() => setIsQueueDisplayOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Role 1: Student Portal */}
        {currentRole === 'student' && (
          <>
            {activeTab === 'overview' && (
              <OverviewTab
                student={{ ...student, unit: currentUnit.name, unitCode: currentUnit.code }}
                protocols={protocols}
                appointments={appointments}
                documents={documents}
                onNavigateToTab={setActiveTab}
                onOpenDocumentModal={() => {
                  setActiveTab('documents');
                }}
                onOpenNewProtocolModal={() => {
                  setActiveTab('protocols');
                  setIsNewProtocolModalOpen(true);
                }}
                onPreviewDocument={(doc) => {
                  setSelectedDocumentForPreview(doc);
                  setIsDocumentPreviewOpen(true);
                }}
              />
            )}

            {activeTab === 'documents' && (
              <DocumentGenerator
                student={{ ...student, unit: currentUnit.name, unitCode: currentUnit.code }}
                issuedDocuments={documents}
                onIssueNewDocument={handleIssueNewDocument}
                onPreviewDocument={(doc) => {
                  setSelectedDocumentForPreview(doc);
                  setIsDocumentPreviewOpen(true);
                }}
              />
            )}

            {activeTab === 'protocols' && (
              <ProtocolsManager
                protocols={protocols}
                onAddProtocol={handleAddProtocol}
                isCreateModalOpen={isNewProtocolModalOpen}
                setIsCreateModalOpen={setIsNewProtocolModalOpen}
              />
            )}

            {activeTab === 'appointments' && (
              <AppointmentsScheduler
                student={{ ...student, unit: currentUnit.name, unitCode: currentUnit.code }}
                appointments={appointments}
                onAddAppointment={handleAddAppointment}
                onCancelAppointment={handleCancelAppointment}
                onOpenQueueDisplay={() => setIsQueueDisplayOpen(true)}
              />
            )}

            {activeTab === 'chat' && (
              <VirtualAssistantChat
                student={student}
                onNavigateToTab={setActiveTab}
                onOpenNewProtocolModal={() => {
                  setActiveTab('protocols');
                  setIsNewProtocolModalOpen(true);
                }}
              />
            )}
          </>
        )}

        {/* Role 2: Secretary / Staff Portal */}
        {currentRole === 'secretary' && (
          <StaffDashboard
            protocols={protocols}
            onUpdateProtocolStatus={handleUpdateProtocolStatus}
            onOpenQueueDisplay={() => setIsQueueDisplayOpen(true)}
            unitName={currentUnit.name}
          />
        )}

        {/* Role 3: Public Document Authenticity Validator */}
        {currentRole === 'validator' && (
          <DocumentValidator
            documents={documents}
            initialCode={validatorTargetCode}
            onPreviewDocument={(doc) => {
              setSelectedDocumentForPreview(doc);
              setIsDocumentPreviewOpen(true);
            }}
          />
        )}
      </main>

      {/* Official Institutional Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-6 justify-center md:justify-start">
              <EtecLogo className="h-8" />
              <CentroPaulaSouzaLogo />
              <GovernoSpBadge />
            </div>

            <div className="flex items-center gap-6 text-[11px] font-medium text-slate-600">
              <a href="https://www.cps.sp.gov.br" target="_blank" rel="noreferrer" className="hover:text-[#B31917] transition-colors">
                Portal Centro Paula Souza
              </a>
              <a href="https://www.vestibulinhoetec.com.br" target="_blank" rel="noreferrer" className="hover:text-[#B31917] transition-colors">
                Vestibulinho ETEC
              </a>
              <a href="https://nsa.cps.sp.gov.br" target="_blank" rel="noreferrer" className="hover:text-[#B31917] transition-colors">
                Sistema NSA
              </a>
              <button
                onClick={() => {
                  setCurrentRole('validator');
                  setActiveTab('validator');
                }}
                className="hover:text-[#B31917] transition-colors font-semibold text-slate-800"
              >
                Autenticador de Documentos
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
            <p>
              © {new Date().getFullYear()} Centro Estadual de Educação Tecnológica Paula Souza. Todos os direitos reservados.
            </p>
            <p>
              SAA · Sistema de Atendimento ao Aluno · Versão Oficial SP.gov.br
            </p>
          </div>
        </div>
      </footer>

      {/* Official Document Preview Modal */}
      <DocumentPreviewModal
        document={selectedDocumentForPreview}
        isOpen={isDocumentPreviewOpen}
        onClose={() => setIsDocumentPreviewOpen(false)}
        onValidateCode={handleOpenValidatorWithCode}
      />

      {/* Live Queue TV Board Modal */}
      <QueueDisplayModal
        isOpen={isQueueDisplayOpen}
        onClose={() => setIsQueueDisplayOpen(false)}
        unitName={currentUnit.name}
      />
    </div>
  );
}
