import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Plane, Home, Globe, Stethoscope, FileText } from "lucide-react";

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

const AccordionSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
            What's Included in Your Journey
          </h3>

          <Accordion type="single" collapsible className="space-y-4">
            {accordionData.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="border border-border rounded-xl overflow-hidden bg-card shadow-soft data-[state=open]:shadow-card transition-shadow"
              >
                <AccordionTrigger className="px-6 py-5 hover:no-underline hover:bg-secondary/30 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="font-display text-lg font-semibold text-foreground text-left">
                      {item.title}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="pl-16 pt-2">
                    <ul className="space-y-3">
                      {item.content.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-muted-foreground"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default AccordionSection;
