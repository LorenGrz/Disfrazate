"use client";

type ProbadorErrorProps = {
  message: string;
  /** El 503 de mantenimiento no se reintenta (ADR 0005). */
  retryable: boolean;
  onRetry: () => void;
  onReset: () => void;
};

export function ProbadorError({
  message,
  retryable,
  onRetry,
  onReset,
}: ProbadorErrorProps) {
  return (
    <section className="flex flex-col items-start gap-6">
      <h2 className="display text-h3">Se trabó el probador</h2>
      <p role="alert" className="max-w-xl">
        {message}
      </p>
      <div className="flex flex-wrap gap-3">
        {retryable ? (
          <button
            type="button"
            onClick={onRetry}
            className="btn btn-accent press"
          >
            Probar de nuevo
          </button>
        ) : null}
        <button type="button" onClick={onReset} className="btn press">
          Elegir otro disfraz
        </button>
      </div>
    </section>
  );
}
