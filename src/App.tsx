import { useEffect, useRef, useState } from 'react';
import { StudyHeader } from './components/StudyHeader';
import { PassageSelector } from './components/PassageSelector';
import { StudyCanvas } from './components/StudyCanvas';
import type { BibleStudy, StudyRequest } from './types/study';

const REFLECTIONS_KEY = 'lampada_testemunho_reflections_v1';

export default function App() {
  const [currentStudy, setCurrentStudy] = useState<BibleStudy | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [reflectionsByStudy, setReflectionsByStudy] = useState<
    Record<string, Record<string, string>>
  >(() => {
    try {
      const raw = localStorage.getItem(REFLECTIONS_KEY);
      return raw
        ? (JSON.parse(raw) as Record<string, Record<string, string>>)
        : {};
    } catch {
      return {};
    }
  });

  const selectorInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(REFLECTIONS_KEY, JSON.stringify(reflectionsByStudy));
    } catch {
      // Ignore storage quota issues silently
    }
  }, [reflectionsByStudy]);

  const scrollToElement = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNewStudy = () => {
    setCurrentStudy(null);
    setErrorMessage(null);
    scrollToElement('topo');
    window.setTimeout(() => {
      selectorInputRef.current?.focus();
    }, 350);
  };

  const handleGenerateStudy = async (request: StudyRequest) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/study', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });

      const payload = (await response.json()) as {
        study?: BibleStudy;
        error?: string;
      };

      if (!response.ok || !payload.study) {
        throw new Error(
          payload.error ||
            'Não foi possível concluir a explicação bíblica neste momento.'
        );
      }

      setCurrentStudy(payload.study);
      scrollToElement('estudo-atual');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Erro de comunicação ao buscar o estudo bíblico.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateReflection = (
    studyId: string,
    questionId: string,
    text: string
  ) => {
    setReflectionsByStudy((prev) => ({
      ...prev,
      [studyId]: {
        ...(prev[studyId] ?? {}),
        [questionId]: text,
      },
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <StudyHeader onNewStudy={handleNewStudy} />

      <main className="flex-1">
        <PassageSelector
          isLoading={isLoading}
          errorMessage={errorMessage}
          onGenerateStudy={handleGenerateStudy}
          selectorInputRef={selectorInputRef}
        />

        {(currentStudy || isLoading) && (
          <StudyCanvas
            study={currentStudy}
            isLoading={isLoading}
            reflections={currentStudy ? reflectionsByStudy[currentStudy.id] ?? {} : {}}
            onUpdateReflection={handleUpdateReflection}
          />
        )}
      </main>

      <footer className="bg-[#FBF9F5] border-t border-[#E5DEC9] py-8 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs text-[#78716C]">
          <p>Lâmpada &amp; Testemunho · Estudo Bíblico</p>
        </div>
      </footer>
    </div>
  );
}
