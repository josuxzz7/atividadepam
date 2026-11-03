import React, { useState, useEffect } from 'react';
import { EtecLogo, CentroPaulaSouzaLogo, GovernoSpBadge } from './EtecLogos';
import { Volume2, VolumeX, Maximize2, Minimize2, X, Bell, User } from 'lucide-react';

interface QueueDisplayModalProps {
  isOpen: boolean;
  onClose: () => void;
  unitName: string;
}

export const QueueDisplayModal: React.FC<QueueDisplayModalProps> = ({
  isOpen,
  onClose,
  unitName,
}) => {
  const [currentTicket, setCurrentTicket] = useState({
    code: 'SEC-042',
    desk: '02',
    sector: 'Secretaria Acadêmica',
    student: 'LUCAS GABRIEL DE OLIVEIRA',
  });

  const [recentCalls, setRecentCalls] = useState([
    { code: 'EST-014', desk: '05', sector: 'Estágio', time: '14:24' },
    { code: 'SEC-041', desk: '01', sector: 'Secretaria', time: '14:20' },
    { code: 'CRD-008', desk: '03', sector: 'Coordenação', time: '14:15' },
    { code: 'SEC-040', desk: '02', sector: 'Secretaria', time: '14:08' },
  ]);

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [currentTime, setCurrentTime] = useState('');
  const [isCallingAnimation, setIsCallingAnimation] = useState(false);

  // Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Web Audio Synth Chime for Ding-Dong calling sound
  const playChime = () => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      const playTone = (freq: number, startTime: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.2, startTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startTime);
        osc.stop(startTime + duration);
      };

      const now = ctx.currentTime;
      playTone(587.33, now, 0.45); // D5
      playTone(880.00, now + 0.35, 0.65); // A5
    } catch {
      // AudioContext not permitted or muted
    }
  };

  const callNextTicket = () => {
    setIsCallingAnimation(true);
    playChime();

    // Push current to recent
    setRecentCalls((prev) => [
      {
        code: currentTicket.code,
        desk: currentTicket.desk,
        sector: currentTicket.sector,
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      },
      ...prev.slice(0, 3),
    ]);

    // Generate next ticket
    const nextNum = parseInt(currentTicket.code.replace('SEC-0', ''), 10) + 1;
    const formatted = `SEC-0${nextNum < 10 ? '0' + nextNum : nextNum}`;
    const desks = ['01', '02', '03', '04'];
    const chosenDesk = desks[Math.floor(Math.random() * desks.length)];
    const sampleNames = [
      'MARIANA SANTOS SILVA',
      'GABRIEL HENRIQUE ALMEIDA',
      'BEATRIZ COSTA FERREIRA',
      'FELIPE RODRIGUES SOUZA',
      'CAMILA LIMA MARTINS',
    ];
    const chosenName = sampleNames[Math.floor(Math.random() * sampleNames.length)];

    setTimeout(() => {
      setCurrentTicket({
        code: formatted,
        desk: chosenDesk,
        sector: 'Secretaria Acadêmica',
        student: chosenName,
      });
      setIsCallingAnimation(false);
    }, 400);
  };

  const repeatCall = () => {
    setIsCallingAnimation(true);
    playChime();
    setTimeout(() => setIsCallingAnimation(false), 1200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-2 sm:p-6 backdrop-blur-md">
      <div className="relative w-full max-w-5xl bg-slate-950 rounded-2xl border-2 border-slate-800 shadow-2xl overflow-hidden flex flex-col h-[90vh]">
        {/* TV Header */}
        <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-4">
            <EtecLogo variant="white" className="h-8" />
            <div className="hidden sm:block border-l border-slate-700 pl-4">
              <span className="text-sm font-bold text-slate-200 block tracking-tight">
                {unitName}
              </span>
              <span className="text-[11px] text-red-400 font-medium">
                Painel Oficial de Chamada de Senhas
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Live Clock */}
            <div className="font-mono text-xl sm:text-2xl font-black text-amber-400 tracking-wider tabular-nums bg-slate-950 px-4 py-1.5 rounded-lg border border-slate-800">
              {currentTime || '14:30:00'}
            </div>

            {/* Sound toggle */}
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
              title={soundEnabled ? 'Silenciar bip' : 'Ativar bip sonoro'}
            >
              {soundEnabled ? <Volume2 className="w-5 h-5 text-emerald-400" /> : <VolumeX className="w-5 h-5 text-slate-500" />}
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* TV Main Body */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 p-6 gap-6 bg-radial from-slate-900 to-slate-950 overflow-y-auto">
          {/* Main Calling Box (2 Cols) */}
          <div className="lg:col-span-2 flex flex-col justify-center items-center bg-slate-900/90 border-2 border-[#B31917]/80 rounded-2xl p-6 sm:p-10 relative overflow-hidden shadow-2xl text-center">
            {isCallingAnimation && (
              <div className="absolute inset-0 bg-[#B31917]/20 animate-pulse pointer-events-none" />
            )}

            <div className="text-red-400 text-xs sm:text-sm font-bold tracking-widest uppercase mb-2 flex items-center gap-2">
              <Bell className="w-4 h-4 animate-bounce" />
              <span>SENHA CHAMADA</span>
            </div>

            {/* Giant Ticket Number */}
            <div className="font-mono text-6xl sm:text-8xl font-black text-white tracking-wider my-2 select-all drop-shadow-md">
              {currentTicket.code}
            </div>

            {/* Student Name */}
            <div className="text-base sm:text-xl font-bold text-slate-300 uppercase tracking-wide mt-2 flex items-center gap-2">
              <User className="w-5 h-5 text-red-500" />
              <span>{currentTicket.student}</span>
            </div>

            {/* Destination Desk Banner */}
            <div className="mt-8 w-full max-w-md bg-gradient-to-r from-[#B31917] to-[#8A0E0D] text-white p-4 rounded-xl shadow-lg border border-red-500/30">
              <span className="text-xs uppercase font-semibold tracking-wider text-red-200 block">
                {currentTicket.sector}
              </span>
              <span className="text-2xl sm:text-3xl font-black tracking-tight block">
                DIRIJA-SE AO GUICHÊ {currentTicket.desk}
              </span>
            </div>
          </div>

          {/* Recent History Sidebar (1 Col) */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 pb-2 border-b border-slate-800">
                Últimas Senhas Chamadas
              </div>

              <div className="space-y-3">
                {recentCalls.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-mono font-bold text-lg text-white block">
                        {item.code}
                      </span>
                      <span className="text-slate-400 text-[11px]">
                        Guichê {item.desk} · {item.sector}
                      </span>
                    </div>
                    <span className="text-amber-400 font-mono text-xs tabular-nums">
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Institutional Gov SP Footer Tag */}
            <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
              <span>Centro Paula Souza</span>
              <span className="font-mono text-emerald-400">● Sistema Operacional</span>
            </div>
          </div>
        </div>

        {/* TV Bottom Secretary Quick Controls */}
        <div className="bg-slate-900/95 border-t border-slate-800 px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="text-slate-400">
            Controle do Atendente:
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={repeatCall}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Bell className="w-3.5 h-3.5 text-amber-400" />
              <span>Repetir Chamada</span>
            </button>

            <button
              onClick={callNextTicket}
              className="px-5 py-2 rounded-lg bg-[#B31917] hover:bg-[#9B1513] text-white font-bold transition-colors shadow-xs flex items-center gap-2 cursor-pointer"
            >
              <span>Chamar Próxima Senha</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
