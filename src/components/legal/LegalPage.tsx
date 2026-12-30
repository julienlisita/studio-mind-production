import type { ReactNode } from 'react';
import './LegalPage.css';

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="legal">
      <div className="mx-auto max-w-[640px]">
        <h1 className="title text-[clamp(32px,8vw,56px)]">{title}</h1>
        {children}
      </div>
    </article>
  );
}
