import {
  ClipboardList,
  MousePointer,
  Package,
  Send,
  PhoneCall,
} from "lucide-react";

const steps = [
  {
    number: 1,
    icon: ClipboardList,
    title: "Review the Comparison Tables",
    description:
      "Explore detailed breakdowns of each treatment category and package type.",
  },
  {
    number: 2,
    icon: MousePointer,
    title: "Select Treatment Category",
    description:
      "Choose from Slimming, Skin, or Hair treatments based on your goals.",
  },
  {
    number: 3,
    icon: Package,
    title: "Choose Package Type",
    description:
      "Decide between Treatment Only or Treatment + Travel based on your needs.",
  },
  {
    number: 4,
    icon: Send,
    title: "Submit Your Details",
    description:
      "Fill out a short form to receive a personalized quote tailored to you.",
  },
  {
    number: 5,
    icon: PhoneCall,
    title: "Care Coordinator Connects",
    description:
      "Our team reaches out to discuss next steps and finalize your plan.",
  },
];

export default function HowToProceed(){return <section className="tp-section tp-tint" id="how-it-works"><div className="tp-container"><div className="tp-heading"><h2>How to Proceed</h2><p>Your journey to transformation in five simple steps</p></div><ol className="tp-five tp-steps">{steps.map(s=><li key={s.number}><span className="tp-step-number">{s.number}</span><s.icon size={25} strokeWidth={1.5} aria-hidden="true"/><h3>{s.title}</h3><p>{s.description}</p></li>)}</ol></div></section>}
