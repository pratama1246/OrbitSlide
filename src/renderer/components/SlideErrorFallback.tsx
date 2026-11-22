import React from 'react';
import { WebsiteSlide } from '../../types';
import { AppLanguage, getTranslations } from '../i18n';

interface SlideErrorFallbackProps {
  slide: WebsiteSlide | null;
  errorMessage?: string;
  retryCount?: number;
  remainingSeconds: number;
  language?: AppLanguage;
  onReload: () => void;
  onNext: () => void;
}

export const SlideErrorFallback: React.FC<SlideErrorFallbackProps> = ({
  slide,
  errorMessage,
  retryCount = 0,
  remainingSeconds,
  language = 'id',
  onReload,
  onNext
}) => {
  const t = getTranslations(language);

  return (
    <div className="workspace-scroll fixed inset-0 z-40 overflow-y-auto bg-slate-50 text-slate-900 dark:bg-light-blue-950 dark:text-slate-100">
      <main className="mx-auto flex min-h-full max-w-3xl items-center px-8 pb-10 pt-24 sm:px-12">
        <section aria-labelledby="slide-error-title" className="w-full">
          <div className="mb-6 h-1 w-12 rounded-full bg-rose-600 dark:bg-rose-400" aria-hidden="true" />
          <h2 id="slide-error-title" className="max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {t.errFallbackTitle}
          </h2>
          <p className="mt-4 break-words text-lg leading-relaxed text-slate-700 dark:text-light-blue-200">
            {slide?.name || t.errFallbackDefaultSlide}
          </p>

          <div className="mt-6 space-y-2 border-t border-slate-200 pt-5 text-sm leading-6 text-slate-600 dark:border-light-blue-800 dark:text-light-blue-200">
            <p className="break-words">{errorMessage || t.errDefaultReason}</p>
            {slide?.url && <p className="break-all text-xs">{slide.url}</p>}
            {retryCount > 0 && <p className="text-xs">{t.errAutoRetry(retryCount)}</p>}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onReload}
              className="min-h-11 rounded-md border border-slate-300 bg-white px-5 text-sm font-semibold transition-colors hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-light-blue-500 dark:border-light-blue-700 dark:bg-light-blue-900 dark:hover:bg-light-blue-800"
            >
              {t.reloadBtn}
            </button>
            <button
              type="button"
              onClick={onNext}
              className="min-h-11 rounded-md bg-orange-500 px-5 text-sm font-semibold text-orange-900 transition-colors hover:bg-orange-400 focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              {t.skipBtn} ({remainingSeconds}s)
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};
