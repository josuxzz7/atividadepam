export type UserRole = 'student' | 'secretary' | 'validator';

export type ProtocolStatus = 'analise' | 'documentacao' | 'deferido' | 'indeferido' | 'concluido';

export type ProtocolCategory = 
  | 'justificativa_falta'
  | 'segunda_chamada'
  | 'aproveitamento_estudos'
  | 'passe_escolar'
  | 'trancamento_matricula'
  | 'mudanca_turma'
  | 'revisao_mencao'
  | 'termo_estagio'
  | 'outro';

export interface Protocol {
  id: string;
  protocolNumber: string;
  category: ProtocolCategory;
  title: string;
  studentName: string;
  studentRm: string;
  studentCourse: string;
  createdAt: string;
  updatedAt: string;
  status: ProtocolStatus;
  description: string;
  documentsAttached?: string[];
  responseFeedback?: string;
  assignedTo?: string;
  priority: 'normal' | 'urgente';
}

export type DocumentType = 
  | 'declaracao_matricula'
  | 'passe_escolar_sptrans'
  | 'passe_escolar_emtu'
  | 'historico_parcial'
  | 'conclusao_modulo'
  | 'comprovante_frequencia';

export interface OfficialDocument {
  id: string;
  code: string; // e.g. ETEC-SP-2025-A89F-4412
  type: DocumentType;
  title: string;
  issueDate: string;
  validUntil: string;
  studentName: string;
  studentRm: string;
  studentCpf: string;
  studentRg: string;
  unitName: string;
  courseName: string;
  period: 'Manhã' | 'Tarde' | 'Noite' | 'Integral';
  semester: string;
  averageAttendance: number; // e.g. 96.4%
  digitalSignatureHash: string;
  certifiedBy: string;
  qrCodeUrl?: string;
}

export interface Appointment {
  id: string;
  ticketNumber: string; // e.g. SEC-042
  sector: 'secretaria' | 'coordenacao' | 'estagio' | 'biblioteca' | 'orientacao';
  serviceType: string;
  date: string;
  timeSlot: string;
  studentName: string;
  studentRm: string;
  status: 'agendado' | 'chamado' | 'atendido' | 'cancelado';
  deskNumber?: number;
}

export interface StudentProfile {
  name: string;
  rm: string; // Registro de Matrícula
  cpf: string;
  rg: string;
  birthDate: string;
  email: string;
  phone: string;
  unit: string;
  unitCode: string;
  course: string;
  modality: 'Técnico Modular' | 'Ensino Médio com Habilitação Técnica (M-TEC)' | 'Novotec Integrado';
  period: 'Manhã' | 'Tarde' | 'Noite' | 'Integral';
  currentModule: string;
  enrollmentStatus: 'Ativo' | 'Trancado' | 'Formando';
  attendanceRate: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'secretary';
  text: string;
  timestamp: string;
  suggestedActions?: { label: string; actionId: string }[];
}
