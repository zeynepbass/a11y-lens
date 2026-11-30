export type StepState = 'done' | 'active' | 'waiting';

export type ProgressStep = Readonly<{
  id: string;
  label: string;
  state: StepState;
  stateLabel: string;
}>;

const markerOf = (step: ProgressStep, position: number): string =>
  step.state === 'done' ? '✓' : String(position + 1);

export const ProgressSteps = ({ steps }: { steps: readonly ProgressStep[] }) => (
  <ol className="al-steps">
    {steps.map((step, position) => (
      <li
        key={step.id}
        className="al-steps__item"
        data-state={step.state}
        {...(step.state === 'active' ? { 'aria-current': 'step' as const } : {})}
      >
        <span className="al-steps__marker" aria-hidden="true">
          {markerOf(step, position)}
        </span>
        <span>{step.label}</span>
        <span>{step.stateLabel}</span>
      </li>
    ))}
  </ol>
);
