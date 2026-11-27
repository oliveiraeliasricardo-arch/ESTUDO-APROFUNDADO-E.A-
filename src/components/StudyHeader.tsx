import React from 'react';

interface StudyHeaderProps {
  onNewStudy: () => void;
}

export const StudyHeader: React.FC<StudyHeaderProps> = ({ onNewStudy }) => {
  return (
    <header className="sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E5DEC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#topo"
          className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
        >
          Lâmpada &amp; Testemunho
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden sm:flex items-center text-sm font-medium text-[#1C1917]"
        >
          <a
            href="#estudo-atual"
            className="py-1 border-b border-[#1E3A8A] whitespace-nowrap shrink-0"
          >
            Estudo Bíblico
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onNewStudy}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-[#FBF9F5] bg-[#1E3A8A] hover:bg-[#172D6E] transition-colors rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            Novo Estudo
          </button>
        </div>
      </div>
    </header>
  );
};
