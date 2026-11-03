import React, { useState } from 'react';
import { Appointment, StudentProfile } from '../types';
import { Calendar, Clock, MapPin, CheckCircle2, Ticket, AlertCircle, Building, Tv, UserCheck, Trash2 } from 'lucide-react';

interface AppointmentsSchedulerProps {
  student: StudentProfile;
  appointments: Appointment[];
  onAddAppointment: (appointment: Omit<Appointment, 'id' | 'ticketNumber' | 'status'>) => void;
  onCancelAppointment: (id: string) => void;
  onOpenQueueDisplay: () => void;
}

export const AppointmentsScheduler: React.FC<AppointmentsSchedulerProps> = ({
  student,
  appointments,
  onAddAppointment,
  onCancelAppointment,
  onOpenQueueDisplay,
}) => {
  const [selectedSector, setSelectedSector] = useState<'secretaria' | 'coordenacao' | 'estagio' | 'biblioteca' | 'orientacao'>('secretaria');
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState('2025-11-05');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('14:30');
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedTicket, setGeneratedTicket] = useState<string | null>(null);

  const sectorServices = {
    secretaria: [
      'Retirada de Histórico Escolar Oficial e Certificados',
      'Assinatura de Documentos e Validação Presencial',
      'Regularização de Documentação Pendente no NSA',
      'Informações sobre Vestibulinho e Rematrícula',
    ],
    coordenacao: [
      'Dúvidas sobre Matriz Curricular e Ementas',
      'Orientação sobre TCC e Projetos Integradores',
      'Análise de Equivalência e Dispensa de Disciplinas',
      'Atendimento com o Coordenador Pedagógico',
    ],
    estagio: [
      'Conferência de Relatório de Estágio Supervisionado',
      'Validação de Convênio de Empresa e Apólice de Seguro',
      'Assinatura de Rescisão ou Aditivo de Estágio',
    ],
    biblioteca: [
      'Devolução e Empréstimo Especial de Livros Técnicos',
      'Ficha Catalográfica para Trabalho de Conclusão de Curso (TCC)',
      'Acesso ao Acervo Digital e Periódicos Capes',
    ],
    orientacao: [
      'Acompanhamento Psicopedagógico e Orientação Educacional',
      'Adaptação Curricular para Alunos com Necessidades Específicas',
    ],
  };

  const timeSlots = [
    '08:30', '09:15', '10:00', '11:00',
    '14:00', '14:45', '15:30', '16:15',
    '18:30', '19:15', '20:00', '20:45',
  ];

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    const service = selectedService || sectorServices[selectedSector][0];

    onAddAppointment({
      sector: selectedSector,
      serviceType: service,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      studentName: student.name,
      studentRm: student.rm,
    });

    const prefix = selectedSector === 'secretaria' ? 'SEC' : selectedSector === 'coordenacao' ? 'CRD' : 'EST';
    const num = Math.floor(10 + Math.random() * 89);
    setGeneratedTicket(`${prefix}-0${num}`);
    setIsSuccess(true);
  };

  return (
    <div className="space-y-6">
      {/* Overview & Quick TV Callout */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-[#B31917] uppercase tracking-wider block mb-1">
            Atendimento Presencial Programado
          </span>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Agendamento de Horário & Senhas
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Agende atendimento sem filas nos setores da {student.unit}
          </p>
        </div>

        <button
          onClick={onOpenQueueDisplay}
          className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
        >
          <Tv className="w-4 h-4 text-[#B31917]" />
          <span>Abrir Painel de TV de Senhas</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Booking Form (2 Cols) */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#B31917]" />
            <span>Selecionar Setor, Data e Horário</span>
          </h3>

          <form onSubmit={handleBookAppointment} className="space-y-5 text-xs">
            {/* Sector Selector */}
            <div>
              <label className="block text-slate-700 font-semibold mb-2">
                1. Escolha o Setor de Atendimento
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: 'secretaria', label: 'Secretaria Acadêmica' },
                  { id: 'coordenacao', label: 'Coordenação de Curso' },
                  { id: 'estagio', label: 'Estágio & Carreiras' },
                  { id: 'biblioteca', label: 'Biblioteca' },
                  { id: 'orientacao', label: 'Orientação Educacional' },
                ].map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => {
                      setSelectedSector(sec.id as any);
                      setSelectedService('');
                    }}
                    className={`p-3 rounded-lg border text-left font-medium transition-all ${
                      selectedSector === sec.id
                        ? 'border-[#B31917] bg-red-50/70 text-[#B31917] font-semibold'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {sec.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Service Type Selection */}
            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                2. Motivo / Tipo do Atendimento
              </label>
              <select
                value={selectedService || sectorServices[selectedSector][0]}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-hidden focus:border-[#B31917] bg-white font-medium"
              >
                {sectorServices[selectedSector].map((svc, i) => (
                  <option key={i} value={svc}>
                    {svc}
                  </option>
                ))}
              </select>
            </div>

            {/* Date and Time slots */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  3. Data Disponível
                </label>
                <input
                  type="date"
                  min="2025-11-04"
                  max="2025-11-30"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-hidden focus:border-[#B31917] font-medium"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  4. Horário do Guichê
                </label>
                <div className="grid grid-cols-4 gap-1.5 max-h-36 overflow-y-auto p-1 border border-slate-200 rounded-lg">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTimeSlot(time)}
                      className={`py-1.5 px-2 rounded text-center text-xs font-mono tabular-nums transition-colors ${
                        selectedTimeSlot === time
                          ? 'bg-[#B31917] text-white font-bold'
                          : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Submit CTA */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                Chegue com 10 minutos de antecedência ao guichê.
              </span>
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#B31917] hover:bg-[#9B1513] rounded-lg transition-colors shadow-2xs cursor-pointer flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Confirmar Agendamento</span>
              </button>
            </div>
          </form>

          {isSuccess && generatedTicket && (
            <div className="mt-4 p-4 rounded-lg bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-xs text-emerald-900 animate-in fade-in duration-200">
              <Ticket className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-emerald-950">
                  Agendamento confirmado com sucesso!
                </p>
                <p className="mt-0.5 text-emerald-800">
                  Sua senha digital é{' '}
                  <strong className="font-mono text-emerald-950 text-sm">{generatedTicket}</strong>.
                  Apresente seu RG ou RM no totem de entrada da ETEC no dia agendado.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Existing Active Appointments (1 Col) */}
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 mb-3 pb-2 border-b border-slate-100 flex items-center justify-between">
              <span>Seus Agendamentos</span>
              <span className="text-xs font-mono text-slate-400">
                {appointments.length} ativos
              </span>
            </h3>

            {appointments.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs">
                <Ticket className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p>Nenhum horário marcado no momento.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {appointments.map((app) => (
                  <div
                    key={app.id}
                    className="p-4 rounded-lg border border-slate-200 bg-slate-50/60 text-xs space-y-2 relative"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-sm bg-slate-900 text-white px-2 py-0.5 rounded">
                        {app.ticketNumber}
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        Confirmado
                      </span>
                    </div>

                    <div className="font-semibold text-slate-800 text-xs">
                      {app.serviceType}
                    </div>

                    <div className="flex items-center gap-3 text-slate-500 font-mono text-[11px] pt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#B31917]" />
                        {app.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#B31917]" />
                        {app.timeSlot}
                      </span>
                      {app.deskNumber && (
                        <span className="text-slate-700 font-sans font-semibold">
                          Guichê {app.deskNumber}
                        </span>
                      )}
                    </div>

                    <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between">
                      <span className="text-[10px] text-slate-400">
                        {app.sector.toUpperCase()}
                      </span>
                      <button
                        onClick={() => onCancelAppointment(app.id)}
                        className="text-[11px] text-red-600 hover:text-red-800 flex items-center gap-1 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Cancelar</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Notice Card */}
          <div className="bg-red-50/60 border border-red-200/60 rounded-xl p-5 text-xs text-red-950">
            <h4 className="font-bold flex items-center gap-1.5 text-red-900 mb-1">
              <AlertCircle className="w-4 h-4 text-[#B31917]" />
              <span>Orientações para o Atendimento</span>
            </h4>
            <ul className="space-y-1 text-slate-700 list-disc list-inside mt-2">
              <li>Apresente documento oficial com foto (RG, CNH) e o número do RM.</li>
              <li>Para retirada de diplomas, o atendimento é estritamente pessoal ou por procuração pública.</li>
              <li>Tolerância de 10 minutos após a chamada no painel do guichê.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
