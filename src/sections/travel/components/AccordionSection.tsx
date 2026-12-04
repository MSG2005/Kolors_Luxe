import { useRef, useState } from "react";
import { Plane, Home, Globe, Stethoscope, FileText, Check, ChevronRight } from "lucide-react";
const accordionData = [
  {
    id: "visa",
    icon: FileText,
    title: "Visa & Travel Assistance",
    content: [
      "Medical visa documentation support",
      "Invitation & treatment confirmation letters",
      "Guidance for medical & attendant visas",
      "Travel planning aligned with treatment schedules",
      "Airport arrival coordination",
      "Assistance for accompanying family members",
    ],
  },
  {
    id: "travel",
    icon: Plane,
    title: "Travel & Arrival Support",
    content: [
      "Suggested travel timelines",
      "Airport pick-up & drop",
      "Local transportation coordination",
      "Arrival assistance & orientation",
    ],
  },
  {
    id: "accommodation",
    icon: Home,
    title: "Accommodation & Stay",
    content: [
      "Stay arranged near treatment center",
      "Clean, medically suitable accommodations",
      "Flexible duration based on recovery needs",
      "Support for extended stays if required",
    ],
  },
  {
    id: "language",
    icon: Globe,
    title: "Language & Local Assistance",
    content: [
      "English-speaking care coordinators",
      "Interpreter support on request",
      "Appointment & clinic coordination",
    ],
  },
  {
    id: "followup",
    icon: Stethoscope,
    title: "Post-Treatment & Follow-Up Care",
    content: [
      "Travel readiness confirmation",
      "Medication & recovery guidance",
      "Virtual follow-ups after returning home",
      "Continued care coordination",
    ],
  },
];

export default function AccordionSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const selected = accordionData[active];
  const Icon = selected.icon;
  return (
    <section className="tp-section tp-inclusions" aria-labelledby="tp-journey-title">
      <div className="tp-container">
        <div className="tp-heading"><h2 id="tp-journey-title">What's Included in Your Journey</h2></div>
        <div className="tp-journey-layout">
          <div className="tp-journey-tabs" role="tablist" aria-label="Journey services" aria-orientation="vertical">
            {accordionData.map((item, index) => (
              <button key={item.id} type="button" role="tab" id={`journey-tab-${item.id}`}
                aria-selected={active === index} aria-controls={`journey-panel-${item.id}`}
                tabIndex={active === index ? 0 : -1}
                ref={el => { tabs.current[index] = el; }}
                onClick={() => setActive(index)}
                onKeyDown={event => {
                  let next = index;
                  if (event.key === "ArrowDown") next = (index + 1) % accordionData.length;
                  else if (event.key === "ArrowUp") next = (index - 1 + accordionData.length) % accordionData.length;
                  else if (event.key === "Home") next = 0;
                  else if (event.key === "End") next = accordionData.length - 1;
                  else return;
                  event.preventDefault(); setActive(next); tabs.current[next]?.focus();
                }}>
                <item.icon size={24} strokeWidth={1.5} aria-hidden="true" />
                <span>{item.title}</span><ChevronRight size={18} aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="tp-journey-panel" role="tabpanel" id={`journey-panel-${selected.id}`}
            aria-labelledby={`journey-tab-${selected.id}`} tabIndex={0}>
            <div className="tp-journey-panel-heading"><span><Icon size={28} strokeWidth={1.5} aria-hidden="true" /></span><h3>{selected.title}</h3></div>
            <ul>{selected.content.map(point => <li key={point}><Check size={19} strokeWidth={1.7} aria-hidden="true" /><span>{point}</span></li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
