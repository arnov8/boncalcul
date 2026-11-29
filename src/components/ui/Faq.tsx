import type { ReactNode } from "react";

/** FAQ en cartes de verre (le JSON-LD FAQPage reste posé par chaque page). */
export default function Faq({
  items,
  title = "Questions fréquentes",
  eyebrow = "FAQ",
  className = "",
}: {
  items: { question: string; answer: ReactNode }[];
  title?: ReactNode;
  eyebrow?: ReactNode;
  className?: string;
}) {
  if (!items.length) return null;
  return (
    <section className={`section-sm ${className}`}>
      <div className="wrap-sm">
        <div className="mb-8 text-center reveal">
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          <h2 className="display t-md">{title}</h2>
        </div>
        <div className="faq">
          {items.map((q, i) => (
            <details key={i} className="faq-item reveal" name="faq">
              <summary>
                <span>{q.question}</span>
                <span className="faq-plus" aria-hidden="true" />
              </summary>
              <div className="faq-answer">{q.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
