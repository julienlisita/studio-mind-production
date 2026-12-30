import { processSteps } from '@/data/services';
import { processWaves } from '@/data/waves';
import './ProcessSteps.css';

export default function ProcessSteps() {
  return (
    <ol className="steps">
      {processSteps.map((step, i) => (
        <li key={step.title}>
          <svg
            aria-hidden="true"
            viewBox="0 0 340 250"
            preserveAspectRatio="none"
            className="steps__wave"
          >
            <path
              d={processWaves[i].d}
              transform="translate(0 25)"
              strokeWidth="4"
              fill="none"
              className={i === processSteps.length - 1 ? 'steps__stroke--last' : 'steps__stroke'}
            />
          </svg>
          <div className="steps__text">
            <h3 className="text-[28px] font-bold leading-[1.2]">{step.title}</h3>
            <p>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
