import { useId, useState, type ReactNode } from "react";
import { Plus, Minus, ChevronDown, ChevronUp } from "lucide-react";
import "@/styles/pages/home.css";

type FAQ = { question: string; answer: ReactNode };
type Props = {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  faqData: Record<string, FAQ[]>;
};
export default function Tabs({ categories, selectedCategory, onSelectCategory, faqData }: Props) {
  const [limit, setLimit] = useState(5);
  const [open, setOpen] = useState<string | null>(null);
  const id = useId();
  const results = (faqData[selectedCategory] ?? []).map((faq, index) => ({
    ...faq, category: selectedCategory, key: `${selectedCategory}-${index}`,
  }));

  const select = (category: string) => { onSelectCategory(category); setLimit(5); setOpen(null); };

  return (
    <div className="luxe-faq">
      <div className="luxe-faq__layout">
        <nav className="luxe-faq__topics" aria-label="FAQ topics">
          <p>BROWSE TOPICS</p>
          {categories.map(category => <button type="button" key={category} onClick={() => select(category)} aria-pressed={selectedCategory === category}>{category}</button>)}
        </nav>
        <div className="luxe-faq__panel" id={`${id}-panel`}>
          <p className="luxe-faq__sr" role="status">{`${selectedCategory}: ${results.length} questions`}</p>
          <div className="luxe-faq__list">
            {results.slice(0, limit).map((faq, index) => {
              const expanded = open === faq.key;
              return (
                <div className="luxe-faq__entry" key={faq.key}>
                  <h4><button type="button" id={`${id}-question-${index}`} aria-expanded={expanded} aria-controls={`${id}-answer-${index}`} onClick={() => setOpen(expanded ? null : faq.key)}>
                    <span>{faq.question}</span>{expanded ? <Minus size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
                  </button></h4>
                  <div id={`${id}-answer-${index}`} hidden={!expanded} className="luxe-faq__answer">
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
          {results.length === 0 && <p>No questions available in this topic. Please choose another topic.</p>}
          {results.length > 0 && <div className="luxe-faq__more">
            {limit < results.length && <button type="button" onClick={() => setLimit(value => value + 5)}>Show more questions <ChevronDown size={16} aria-hidden="true" /></button>}
            {limit >= results.length && limit > 5 && <button type="button" onClick={() => {
              setLimit(5); setOpen(null);
              const panel = document.getElementById(`${id}-panel`);
              if (panel && panel.getBoundingClientRect().top < 0) panel.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
            }}>Show less <ChevronUp size={16} aria-hidden="true" /></button>}
            <span>Showing {Math.min(limit, results.length)} of {results.length} questions</span>
          </div>}
        </div>
      </div>
    </div>
  );
}
