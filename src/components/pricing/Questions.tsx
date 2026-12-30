import Pending from '@/components/ui/Pending';
import './Questions.css';

export default function Questions({
  items,
}: {
  items: readonly { question: string; answer: { pending: string } | string }[];
}) {
  return (
    <div className="min-w-0 basis-full border-t border-[var(--color-line-medium)] bureau:flex-[1.7_1_620px]">
      {items.map((item) => (
        <details key={item.question} className="question">
          <summary>
            {item.question}
            <span aria-hidden="true" className="question__mark" />
          </summary>
          {typeof item.answer === 'string' ? (
            <p className="question__answer">{item.answer}</p>
          ) : (
            <Pending label={item.answer.pending} className="mb-[26px]" />
          )}
        </details>
      ))}
    </div>
  );
}
