import React from 'react';

export const EtecLogo: React.FC<{ 
  className?: string; 
  variant?: 'full' | 'compact' | 'white';
  inverted?: boolean;
}> = ({
  className = 'h-9',
  variant = 'full',
  inverted = false,
}) => {
  const isWhite = variant === 'white' || inverted;

  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <img
          src="/assets/aistudio/image_5c6d5f88.png"
          alt="Etec - Escola Técnica Estadual"
          className={`h-full max-h-9 w-auto object-contain ${
            isWhite ? 'brightness-0 invert' : ''
          }`}
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  if (isWhite) {
    return (
      <div className={`inline-flex items-center gap-2 ${className}`}>
        <div className="bg-white px-2.5 py-1 rounded-md shadow-2xs flex items-center justify-center">
          <img
            src="/assets/aistudio/image_5c6d5f88.png"
            alt="Etec - Escola Técnica Estadual"
            className="h-7 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src="/assets/aistudio/image_5c6d5f88.png"
        alt="Etec - Escola Técnica Estadual"
        className="h-9 w-auto object-contain"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

export const CentroPaulaSouzaLogo: React.FC<{ className?: string; inverted?: boolean }> = ({
  className = 'h-8',
  inverted = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-2 select-none ${className}`}>
      {/* CPS Emblem: Red circle with stylized bird/book geometry */}
      <svg
        viewBox="0 0 100 100"
        className="w-7 h-7 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="50" cy="50" r="48" fill="#B31917" />
        {/* Stylized white bird/wings of CPS */}
        <path
          d="M24 64C24 64 36 62 48 50C48 50 40 40 32 40C24 40 20 46 20 46L24 64Z"
          fill="white"
        />
        <path
          d="M76 64C76 64 64 62 52 50C52 50 60 40 68 40C76 40 80 46 80 46L76 64Z"
          fill="white"
        />
        <path
          d="M50 30C46 38 48 48 50 56C52 48 54 38 50 30Z"
          fill="white"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span className={`text-[11px] font-bold tracking-tight ${inverted ? 'text-white' : 'text-slate-800'}`}>
          CENTRO PAULA SOUZA
        </span>
        <span className={`text-[9px] font-medium tracking-wide ${inverted ? 'text-slate-300' : 'text-slate-500'} mt-0.5`}>
          Educação Profissional Pública
        </span>
      </div>
    </div>
  );
};

export const GovernoSpBadge: React.FC<{ className?: string; inverted?: boolean }> = ({
  className = '',
  inverted = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-2 select-none ${className}`}>
      {/* São Paulo Flag / Gov SP Minimalist Red/Black/White Emblem */}
      <div className="w-5 h-5 rounded-xs flex flex-col overflow-hidden border border-slate-300 dark:border-slate-700 shadow-2xs">
        <div className="h-1 bg-black w-full" />
        <div className="h-1 bg-white w-full" />
        <div className="h-1 bg-[#B31917] w-full" />
        <div className="h-1 bg-white w-full" />
        <div className="h-1 bg-black w-full" />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`text-[10px] font-black uppercase tracking-wider ${inverted ? 'text-white' : 'text-slate-900'}`}>
          SÃO PAULO
        </span>
        <span className={`text-[8px] font-semibold uppercase tracking-tight ${inverted ? 'text-slate-300' : 'text-slate-500'}`}>
          Governo do Estado
        </span>
      </div>
    </div>
  );
};
