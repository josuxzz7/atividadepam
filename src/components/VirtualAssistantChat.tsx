import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, StudentProfile } from '../types';
import { VIRTUAL_ASSISTANT_FAQ } from '../data/mockData';
import { Send, Bot, User, Sparkles, HelpCircle, ArrowRight, CornerDownLeft } from 'lucide-react';
import { EtecLogo } from './EtecLogos';

interface VirtualAssistantChatProps {
  student: StudentProfile;
  onNavigateToTab: (tab: string) => void;
  onOpenNewProtocolModal: () => void;
}

export const VirtualAssistantChat: React.FC<VirtualAssistantChatProps> = ({
  student,
  onNavigateToTab,
  onOpenNewProtocolModal,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: `Olá, ${student.name.split(' ')[0]}! Sou a Tati, assistente virtual de atendimento da ETEC. Como posso te orientar hoje sobre declarações, requerimentos, faltas ou estágio?`,
      timestamp: '14:30',
      suggestedActions: [
        { label: 'Emitir Declaração de Matrícula', actionId: 'docs' },
        { label: 'Justificar Falta com Atestado', actionId: 'new_protocol' },
        { label: 'Regras de Bilhete Único / SPTrans', actionId: 'faq_sptrans' },
      ],
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleActionClick = (actionId: string) => {
    if (actionId === 'docs') {
      onNavigateToTab('documents');
    } else if (actionId === 'new_protocol') {
      onOpenNewProtocolModal();
    } else if (actionId === 'appointments') {
      onNavigateToTab('appointments');
    } else if (actionId === 'faq_sptrans') {
      sendUserQuery('Como solicitar o Passe Escolar / SPTrans?');
    }
  };

  const getAssistantAnswer = (query: string): { text: string; actions?: { label: string; actionId: string }[] } => {
    const q = query.toLowerCase();

    if (q.includes('passe') || q.includes('sptrans') || q.includes('bilhete') || q.includes('emtu') || q.includes('top')) {
      return {
        text: 'Para o Passe Escolar (SPTrans/EMTU/TOP): seus dados cadastrais são homologados semestralmente pela Secretaria da ETEC. Você pode emitir sua Declaração de Matrícula para o Passe Escolar instantaneamente com código digital no menu de Documentos.',
        actions: [{ label: 'Emitir Declaração para Passe Escolar', actionId: 'docs' }],
      };
    }

    if (q.includes('falta') || q.includes('atestado') || q.includes('médico') || q.includes('ausência')) {
      return {
        text: 'Conforme o Regimento Comum das ETECs (Centro Paula Souza), você deve protocolar o atestado médico em até 5 dias úteis a contar do término do afastamento. Anexe o documento com o CID legível pelo menu de Requerimentos.',
        actions: [{ label: 'Abrir Requerimento de Falta', actionId: 'new_protocol' }],
      };
    }

    if (q.includes('estágio') || q.includes('tce') || q.includes('convênio') || q.includes('empresa')) {
      return {
        text: 'O Termo de Compromisso de Estágio (TCE) deve ser preenchido pela empresa contratante e assinado pelo Coordenador de Estágio da sua ETEC antes do início das atividades. Abra um requerimento com as vias digitais.',
        actions: [
          { label: 'Protocolar Termo de Estágio', actionId: 'new_protocol' },
          { label: 'Agendar com Coord. de Estágio', actionId: 'appointments' },
        ],
      };
    }

    if (q.includes('menção') || q.includes('nota') || q.includes('mb') || q.includes('recuperação') || q.includes('i')) {
      return {
        text: 'O Centro Paula Souza avalia por menções de competência: MB (Muito Bom), B (Bom), R (Regular - aprovado) e I (Insatisfatório - reprovação no componente). Alunos com menção I têm direito à recuperação contínua e intensiva antes do Conselho de Classe Final.',
      };
    }

    if (q.includes('rematrícula') || q.includes('calendário') || q.includes('semestre') || q.includes('matrícula')) {
      return {
        text: 'A rematrícula para o próximo semestre ocorre online através do NSA / Portal do Aluno do Centro Paula Souza ao final das avaliações do conselho de classe. Certifique-se de que não possui pendências documentais na Secretaria.',
        actions: [{ label: 'Agendar na Secretaria', actionId: 'appointments' }],
      };
    }

    if (q.includes('segunda chamada') || q.includes('prova')) {
      return {
        text: 'A segunda chamada de avaliações deve ser solicitada em até 48 horas após a aplicação da prova original, mediante justificativa fundamentada e deferimento do professor da disciplina.',
        actions: [{ label: 'Requerer Segunda Chamada', actionId: 'new_protocol' }],
      };
    }

    return {
      text: 'Entendi sua dúvida. Para situações específicas que não estejam no catálogo automático, você pode abrir um requerimento formal na Secretaria ou agendar atendimento presencial no guichê da sua ETEC.',
      actions: [
        { label: 'Abrir Requerimento Formal', actionId: 'new_protocol' },
        { label: 'Agendar Horário Presencial', actionId: 'appointments' },
      ],
    };
  };

  const sendUserQuery = (queryText: string) => {
    if (!queryText.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: queryText.trim(),
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getAssistantAnswer(queryText);
      const botMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: response.text,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: response.actions,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendUserQuery(inputValue);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Chat Stream (2 Cols) */}
      <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl shadow-xs flex flex-col h-[650px] overflow-hidden">
        {/* Chat Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#B31917] flex items-center justify-center text-white border border-red-400/30 shrink-0">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-white">Tati · Atendimento ETEC</span>
                <span className="text-[10px] text-emerald-400 font-medium bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
                  Online
                </span>
              </div>
              <span className="text-[11px] text-slate-400">
                Assistente Virtual Oficial do Centro Paula Souza
              </span>
            </div>
          </div>
          <EtecLogo variant="white" className="h-6" />
        </div>

        {/* Messages Stream */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';

            return (
              <div
                key={msg.id}
                className={`flex gap-3 text-xs ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-7 h-7 rounded-full bg-[#B31917] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 shadow-2xs ${
                    isUser
                      ? 'bg-[#B31917] text-white rounded-tr-xs'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-tl-xs'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                  {/* Action buttons if provided */}
                  {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                      {msg.suggestedActions.map((action, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleActionClick(action.actionId)}
                          className="px-2.5 py-1 text-[11px] font-semibold bg-red-50 hover:bg-red-100 text-[#B31917] border border-red-200/80 rounded-md transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <span>{action.label}</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      ))}
                    </div>
                  )}

                  <span
                    className={`block text-[10px] mt-1.5 font-mono ${
                      isUser ? 'text-red-200 text-right' : 'text-slate-400 text-left'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>

                {isUser && (
                  <div className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex gap-3 text-xs justify-start items-center">
              <div className="w-7 h-7 rounded-full bg-[#B31917] text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-2xs flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            placeholder="Digite sua dúvida sobre a ETEC (ex: Passe Escolar, atestado, estágio)..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-hidden focus:border-[#B31917] focus:ring-1 focus:ring-[#B31917]"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="bg-[#B31917] hover:bg-[#9B1513] disabled:opacity-40 text-white p-2.5 rounded-lg transition-colors cursor-pointer shrink-0"
            title="Enviar mensagem"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Suggested Questions & FAQ Cards (1 Col) */}
      <div className="space-y-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900 mb-3 pb-2 border-b border-slate-100">
            <HelpCircle className="w-4 h-4 text-[#B31917]" />
            <span>Perguntas Frequentes (FAQ)</span>
          </div>

          <div className="space-y-2">
            {VIRTUAL_ASSISTANT_FAQ.map((faq, idx) => (
              <button
                key={idx}
                onClick={() => sendUserQuery(faq.question)}
                className="w-full text-left p-3 rounded-lg border border-slate-100 bg-slate-50/60 hover:bg-slate-100 hover:border-slate-300 transition-all text-xs group"
              >
                <div className="font-semibold text-slate-800 group-hover:text-[#B31917] transition-colors leading-snug">
                  {faq.question}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Institutional Contact Card */}
        <div className="bg-slate-900 text-white rounded-xl p-5 text-xs space-y-3">
          <div className="font-bold text-slate-200 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Atendimento Presencial na {student.unit}</span>
          </div>
          <p className="text-slate-400 leading-relaxed text-[11px]">
            Horário de funcionamento da Secretaria Acadêmica: de Segunda a Sexta-feira, das 08h00 às 21h00.
          </p>
          <div className="pt-2 border-t border-slate-800 text-slate-300 text-[11px] space-y-1">
            <div>Telefone: (11) 3322-2200</div>
            <div>E-mail: secretaria@etec.sp.gov.br</div>
          </div>
        </div>
      </div>
    </div>
  );
};
