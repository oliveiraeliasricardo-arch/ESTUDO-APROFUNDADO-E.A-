import React, { useState } from 'react';
import { BookOpen, Search, Loader2 } from 'lucide-react';
import { BIBLE_BOOKS } from '../data/bibleBooks';
import type { StudyRequest } from '../types/study';

interface PassageSelectorProps {
  isLoading: boolean;
  errorMessage: string | null;
  onGenerateStudy: (request: StudyRequest) => void;
  selectorInputRef: React.RefObject<HTMLInputElement | null>;
}

export const PassageSelector: React.FC<PassageSelectorProps> = ({
  isLoading,
  errorMessage,
  onGenerateStudy,
  selectorInputRef,
}) => {
  const [mode, setMode] = useState<'picker' | 'custom'>('picker');
  const [selectedBook, setSelectedBook] = useState<string>('');
  const [selectedChapter, setSelectedChapter] = useState<number | ''>('');
  const [verseRange, setVerseRange] = useState<string>('');
  const [customReference, setCustomReference] = useState<string>('');
  const [customText, setCustomText] = useState<string>('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  const currentBookObj = BIBLE_BOOKS.find((b) => b.name === selectedBook);

  const handleBookChange = (bookName: string) => {
    setSelectedBook(bookName);
    setSelectedChapter(bookName ? 1 : '');
    setVerseRange('');
    setValidationError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    setValidationError(null);

    if (mode === 'picker') {
      if (!selectedBook || !selectedChapter) {
        setValidationError(
          'Selecione um livro bíblico e um capítulo para iniciar o estudo.'
        );
        return;
      }
      const cleanVerses = verseRange.trim();
      const formattedRef = cleanVerses
        ? `${selectedBook} ${selectedChapter}:${cleanVerses}`
        : `${selectedBook} ${selectedChapter}`;
      onGenerateStudy({
        reference: formattedRef,
      });
    } else {
      if (!customReference.trim() && !customText.trim()) {
        setValidationError(
          'Informe uma referência bíblica ou cole um texto para iniciar o estudo.'
        );
        return;
      }
      onGenerateStudy({
        reference: customReference.trim(),
        customText: customText.trim() || undefined,
      });
    }
  };

  return (
    <section
      id="topo"
      className="border-b border-[#E5DEC9] bg-[#FBF9F5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Biblical Text Selector */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <form
              onSubmit={handleSubmit}
              className="bg-[#F5F1E8] border border-[#E5DEC9] rounded-lg p-5 sm:p-6"
            >
              {/* Mode Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-5 border-b border-[#E5DEC9]">
                <div
                  role="tablist"
                  aria-label="Modo de seleção do texto bíblico"
                  className="inline-flex items-center p-1 bg-[#EBE4D4] rounded-md"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'picker'}
                    onClick={() => setMode('picker')}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      mode === 'picker'
                        ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    Livro e Capítulo
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'custom'}
                    onClick={() => setMode('custom')}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      mode === 'custom'
                        ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    Digitar ou Colar Texto
                  </button>
                </div>

                <span className="text-xs text-[#78716C] tabular-nums">
                  66 livros canônicos
                </span>
              </div>

              {mode === 'picker' ? (
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mb-5">
                  <div className="sm:col-span-5">
                    <label
                      htmlFor="bible-book"
                      className="block text-xs font-medium text-[#44403C] mb-1.5"
                    >
                      Livro Bíblico
                    </label>
                    <select
                      id="bible-book"
                      value={selectedBook}
                      onChange={(e) => handleBookChange(e.target.value)}
                      className="w-full h-10 px-3 bg-[#FBF9F5] border border-[#D6CEBE] rounded-md text-sm text-[#1C1917] focus:outline-none focus:border-[#1E3A8A]"
                    >
                      <option value="">Selecione um livro...</option>
                      <optgroup label="Antigo Testamento">
                        {BIBLE_BOOKS.filter((b) => b.testament === 'AT').map(
                          (book) => (
                            <option key={book.name} value={book.name}>
                              {book.name}
                            </option>
                          )
                        )}
                      </optgroup>
                      <optgroup label="Novo Testamento">
                        {BIBLE_BOOKS.filter((b) => b.testament === 'NT').map(
                          (book) => (
                            <option key={book.name} value={book.name}>
                              {book.name}
                            </option>
                          )
                        )}
                      </optgroup>
                    </select>
                  </div>

                  <div className="sm:col-span-3">
                    <label
                      htmlFor="bible-chapter"
                      className="block text-xs font-medium text-[#44403C] mb-1.5"
                    >
                      Capítulo
                    </label>
                    <select
                      id="bible-chapter"
                      value={selectedChapter}
                      disabled={!currentBookObj}
                      onChange={(e) =>
                        setSelectedChapter(
                          e.target.value ? Number(e.target.value) : ''
                        )
                      }
                      className="w-full h-10 px-3 bg-[#FBF9F5] disabled:opacity-60 border border-[#D6CEBE] rounded-md text-sm text-[#1C1917] tabular-nums focus:outline-none focus:border-[#1E3A8A]"
                    >
                      {!currentBookObj ? (
                        <option value="">—</option>
                      ) : (
                        Array.from(
                          { length: currentBookObj.chapters },
                          (_, idx) => idx + 1
                        ).map((chap) => (
                          <option key={chap} value={chap}>
                            Cap. {chap}
                          </option>
                        ))
                      )}
                    </select>
                  </div>

                  <div className="sm:col-span-4">
                    <label
                      htmlFor="bible-verses"
                      className="block text-xs font-medium text-[#44403C] mb-1.5"
                    >
                      Versículos (opcional)
                    </label>
                    <input
                      id="bible-verses"
                      ref={selectorInputRef}
                      type="text"
                      value={verseRange}
                      onChange={(e) => setVerseRange(e.target.value)}
                      placeholder="Ex.: 6-12 ou 14"
                      className="w-full h-10 px-3 bg-[#FBF9F5] border border-[#D6CEBE] rounded-md text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4 mb-5">
                  <div>
                    <label
                      htmlFor="custom-ref"
                      className="block text-xs font-medium text-[#44403C] mb-1.5"
                    >
                      Referência Bíblica
                    </label>
                    <div className="relative">
                      <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="custom-ref"
                        ref={selectorInputRef}
                        type="text"
                        value={customReference}
                        onChange={(e) => setCustomReference(e.target.value)}
                        placeholder="Ex.: Daniel 8:14, João 3:16, Salmo 23:1-6..."
                        className="w-full h-10 pl-9 pr-3 bg-[#FBF9F5] border border-[#D6CEBE] rounded-md text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#1E3A8A]"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="custom-passage-text"
                      className="block text-xs font-medium text-[#44403C] mb-1.5"
                    >
                      Texto Bíblico (opcional — cole os versículos se desejar)
                    </label>
                    <textarea
                      id="custom-passage-text"
                      rows={3}
                      value={customText}
                      onChange={(e) => setCustomText(e.target.value)}
                      placeholder="Cole aqui o texto bíblico completo para análise direta..."
                      className="w-full p-3 bg-[#FBF9F5] border border-[#D6CEBE] rounded-md text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#1E3A8A] resize-y"
                    />
                  </div>
                </div>
              )}

              {/* Submit Row */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full sm:w-auto h-10 px-5 bg-[#1E3A8A] hover:bg-[#172D6E] disabled:opacity-60 text-[#FBF9F5] text-sm font-medium rounded-md transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Preparando estudo...
                    </>
                  ) : (
                    <>
                      <BookOpen className="w-4 h-4" />
                      Explicar Texto Bíblico
                    </>
                  )}
                </button>
              </div>

              {(validationError || errorMessage) && (
                <div
                  role="alert"
                  className="mt-4 p-3 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-xs sm:text-sm text-[#991B1B]"
                >
                  {validationError ?? errorMessage}
                </div>
              )}

            </form>
          </div>

          {/* Right Column: Editorial Photographic Anchor */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="flex-1 flex flex-col">
              <div className="relative flex-1 min-h-[260px] lg:min-h-0 rounded-lg overflow-hidden border border-[#E5DEC9] bg-[#EBE4D4]">
                {!heroImageFailed ? (
                  <img
                    src="/src/assets/images/archival_bible_study_1795765732879.jpg"
                    alt="Bíblia de estudo aberta sobre mesa de madeira ao lado de livros clássicos sob luz natural da manhã"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageFailed(true)}
                    className="w-full h-full lg:h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F5F1E8] to-[#E5DEC9]">
                    <BookOpen className="w-10 h-10 text-[#78350F] mb-3" />
                    <p className="font-editorial text-xl text-[#1C1917]">
                      Lâmpada para os meus pés é a tua palavra
                    </p>
                    <p className="text-xs text-[#78716C] mt-1">Salmo 119:105</p>
                  </div>
                )}
              </div>
              <figcaption className="text-xs font-editorial italic text-[#78716C] mt-2.5">
                Fig. 1 — Estudo devocional das Escrituras Sagradas em diálogo com
                as obras do Espírito de Profecia.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
