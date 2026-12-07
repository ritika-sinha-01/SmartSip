import { Check } from 'lucide-react';

export default function SipProgressStepper({ steps, currentStepIndex }) {
  return (
    <nav aria-label="SIP creation progress" className="border-b border-line bg-slate-50/70 px-4 py-3 sm:px-6">
      <ol className="grid grid-cols-4 gap-2">
        {steps.map((step, index) => {
          const isCompleted = index < currentStepIndex;
          const isCurrent = index === currentStepIndex;

          return (
            <li key={step.id} className="flex items-center gap-2 min-w-0">
              <div
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition ${
                  isCompleted
                    ? 'bg-accent text-white'
                    : isCurrent
                      ? 'bg-navy-950 text-white ring-4 ring-navy-950/10'
                      : 'border border-line bg-white text-muted'
                }`}
              >
                {isCompleted ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : index + 1}
              </div>
              <span
                className={`truncate text-[11px] sm:text-xs ${
                  isCurrent
                    ? 'font-semibold text-navy-950'
                    : isCompleted
                      ? 'font-semibold text-accent-dark'
                      : 'font-medium text-muted'
                }`}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
