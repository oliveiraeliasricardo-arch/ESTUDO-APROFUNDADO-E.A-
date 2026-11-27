import React, { useState } from 'react';
import { Printer, Check } from 'lucide-react';
import type { BibleStudy } from '../types/study';

interface StudyCanvasProps {
  study: BibleStudy | null;
  isLoading: boolean;
  reflections: Record<string, string>;
  onUpdateReflection: (studyId: string, questionId: string, text: string) => void;
}

export const StudyCanvas: React.FC<StudyCanvasProps> = ({
  study,
  isLoading,
  reflections,
  onUpdateReflection,
}) => {
  const [recentlySavedQuestion, setRecentlySavedQuestion] = useState<string | null>(
    null
  );

  if (!study && !isLoading) {
    return null;
  }

  const handleReflectionChange = (questionId: string, value: string) => {
    if (!study) return;
    onUpdateReflection(study.id, questionId, value);
    setRecentlySavedQuestion(questionId);
    window.setTimeout(() => {
      setRecentlySavedQuestion((prev) => (prev === questionId ? null : prev));
    }, 1500);
  };

  return (
    <section
      id="estudo-atual"
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
    >
      {isLoading && (
        <div className="mb-8 p-5 rounded-lg border border-[#D6CEBE] bg-[#F5F1E8] flex items-center justify-between gap-4">
          <div>
            <p className="font-editorial text-xl font-semibold text-[#1C1917]">
              Elaborando estudo bíblico...
            </p>
            <p className="text-sm text-[#57534E] mt-0.5">
              Preparando contexto histórico, explicação do texto, escritos de
              Ellen G. White e aplicação cotidiana.
            </p>
          </div>
          <div className="h-5 w-5 rounded-full border-2 border-[#1E3A8A] border-t-transparent animate-spin shrink-0" />
        </div>
      )}

      {study && (
        <>
      {/* Study Masthead */}
      <div className="pb-8 mb-10 border-b border-[#D6CEBE]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex flex-wrap items-center gap-2 text-xs tracking-widest uppercase text-[#78716C] font-medium">
            <span>{study.reference}</span>
          </div>

          <div className="flex items-center gap-3 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-2 text-xs font-medium rounded-md border border-[#D6CEBE] bg-[#FBF9F5] text-[#44403C] hover:text-[#1C1917] hover:border-[#A8A29E] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Imprimir Estudo
            </button>
          </div>
        </div>

        <h2
          className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1917] leading-[1.12] tracking-tight"
          style={{ textWrap: 'balance' }}
        >
          {study.title}
        </h2>
        <p className="font-editorial italic text-xl text-[#57534E] mt-2">
          {study.subtitle}
        </p>
      </div>

      {/* Single-Column Editorial Reading Canvas */}
      <div>
        <article className="space-y-12">
          {/* Biblical Text Block */}
          <div className="bg-[#F5F1E8] border border-[#E5DEC9] rounded-lg p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b border-[#E5DEC9]">
              <span className="text-xs tracking-widest uppercase text-[#78350F] font-semibold">
                Texto Bíblico Selecionado
              </span>
              <span className="text-xs text-[#78716C] font-medium">
                {study.reference}
              </span>
            </div>
            <blockquote className="font-editorial text-xl sm:text-[22px] leading-[1.7] text-[#1C1917]">
              “{study.biblicalText}”
            </blockquote>
          </div>

          {/* 01. Contexto Histórico e Literário */}
          <section className="max-w-prose">
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1C1917] mb-4">
              01. Contexto Histórico e Literário
            </h3>
            <p className="drop-cap text-base leading-[1.8] text-[#292524]">
              {study.historicalContext}
            </p>
          </section>

          <hr className="border-[#E5DEC9]" />

          {/* 02. Explicação do Texto */}
          <section className="max-w-prose space-y-5">
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1C1917]">
              02. Explicação do Texto
            </h3>
            <div className="space-y-4">
              {study.adventistExposition.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-[1.8] text-[#292524]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          <hr className="border-[#E5DEC9]" />

          {/* 03. Escritos de Ellen G. White */}
          <section className="max-w-prose space-y-8">
            <div>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1C1917] mb-1">
                03. Luz nos Escritos de Ellen G. White
              </h3>
              <p className="text-xs tracking-wide uppercase text-[#78716C]">
                Referências comentadas do Espírito de Profecia
              </p>
            </div>

            <div className="space-y-8">
              {study.ellenWhiteInsights.map((insight, idx) => (
                <div key={idx} className="space-y-4">
                  <div className="flex flex-wrap items-baseline gap-2 text-xs text-[#78350F] font-semibold tracking-wide uppercase">
                    <span>{insight.workTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#78716C] font-medium normal-case">
                      {insight.chapterAndReference}
                    </span>
                  </div>

                  <blockquote className="py-5 border-y border-[#E5DEC9] font-editorial italic text-xl sm:text-2xl leading-[1.55] text-[#1C1917]">
                    “{insight.keyExcerpt}”
                  </blockquote>

                  <p className="text-base leading-[1.8] text-[#292524]">
                    {insight.commentary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <hr className="border-[#E5DEC9]" />

          {/* 04. Aplicação Prática para a Vida Cotidiana */}
          <section className="space-y-6">
            <div className="max-w-prose">
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1C1917] mb-2">
                04. Aplicação Prática para a Vida Cotidiana
              </h3>
              <p className="text-base leading-[1.8] text-[#292524]">
                {study.practicalApplicationSummary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {study.practicalSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-[#F5F1E8] border border-[#E5DEC9] rounded-lg flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs tracking-widest uppercase text-[#1E3A8A] font-semibold mb-2">
                      {step.area}
                    </p>
                    <p className="text-base font-medium text-[#1C1917] leading-snug mb-3">
                      {step.action}
                    </p>
                  </div>
                  <p className="text-sm text-[#57534E] leading-relaxed pt-3 border-t border-[#E5DEC9]">
                    {step.whyItMatters}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <hr className="border-[#E5DEC9]" />

          {/* 05. Perguntas para Reflexão Diária */}
          <section className="space-y-6">
            <div className="max-w-prose">
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1C1917] mb-1">
                05. Perguntas para Reflexão Diária
              </h3>
              <p className="text-sm text-[#57534E]">
                Reserve alguns minutos ao final deste estudo para responder em
                oração. Suas anotações ficam salvas automaticamente neste
                dispositivo.
              </p>
            </div>

            <div className="space-y-6">
              {study.dailyReflectionQuestions.map((item, idx) => {
                const answer = reflections[item.id] ?? '';
                const isJustSaved = recentlySavedQuestion === item.id;
                return (
                  <div
                    key={item.id}
                    className="p-5 sm:p-6 bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg space-y-3"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-editorial text-2xl font-semibold text-[#1E3A8A] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <div>
                        <p className="text-base font-medium text-[#1C1917] leading-relaxed">
                          {item.question}
                        </p>
                        <p className="text-xs text-[#78716C] italic mt-1">
                          {item.meditationPrompt}
                        </p>
                      </div>
                    </div>

                    <div className="pl-0 sm:pl-9 no-print">
                      <label
                        htmlFor={`reflection-${item.id}`}
                        className="sr-only"
                      >
                        Sua reflexão pessoal para a pergunta {idx + 1}
                      </label>
                      <textarea
                        id={`reflection-${item.id}`}
                        rows={2}
                        value={answer}
                        onChange={(e) =>
                          handleReflectionChange(item.id, e.target.value)
                        }
                        placeholder="Escreva aqui sua reflexão e decisão pessoal para hoje..."
                        className="w-full p-3 bg-[#F5F1E8] border border-[#E5DEC9] rounded-md text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#1E3A8A] resize-y"
                      />
                      {isJustSaved && (
                        <p className="text-xs text-[#14532D] inline-flex items-center gap-1 mt-1.5">
                          <Check className="w-3.5 h-3.5" />
                          Anotação salva localmente
                        </p>
                      )}
                    </div>

                    {answer.trim() && (
                      <div className="hidden print:block pl-9 pt-2 text-sm text-[#292524] italic">
                        Minha anotação: {answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Closing Prayer */}
            <div className="p-6 bg-[#F5F1E8] border border-[#E5DEC9] rounded-lg">
              <p className="text-xs tracking-widest uppercase text-[#78350F] font-semibold mb-2">
                Oração de Encerramento
              </p>
              <p className="font-editorial italic text-xl leading-relaxed text-[#292524]">
                “{study.closingPrayer}”
              </p>
            </div>
          </section>
        </article>
      </div>
        </>
      )}
    </section>
  );
};
