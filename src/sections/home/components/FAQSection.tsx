import React, { useId, useState } from "react";
import { Plus, Minus } from "lucide-react";
export default function FAQSection({ faqs = [] }) {
  const [active, setActive] = useState(null);
  const id = useId();
  return (
    <div className="faq-list">
      {faqs.map((faq, index) => (
        <div className="faq-entry" key={index}>
          <h3>
            <button
              type="button"
              aria-expanded={active === index}
              aria-controls={`${id}-${index}`}
              onClick={() => setActive(active === index ? null : index)}
            >
              <span>{faq.question}</span>
              {active === index ? <Minus size={18} /> : <Plus size={18} />}
            </button>
          </h3>
          {active === index && (
            <div className="faq-answer" id={`${id}-${index}`}>
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
