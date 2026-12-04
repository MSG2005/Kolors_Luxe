import "@/styles/pages/home.css";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Video, MessageSquare, Calendar, FileText } from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "Online Specialist Consultation",
    description:
      "Connect with our board-certified doctors before you travel. We evaluate your medical history, treatment goals, and suitability for hair transplant, skin procedures or weight loss programs.",
  },
  {
    icon: Calendar,
    title: "Confirmed Appointment Scheduling",
    description:
      "Secure your treatment slots in advance to ensure priority scheduling during your stay in India.",
  },
  {
    icon: Video,
    title: "Virtual Medical Assessment",
    description:
      "Share clinical reports, scalp images or body composition details for preliminary evaluation and customized planning.",
  },
  {
    icon: FileText,
    title: "Post-Treatment Global Follow-Up",
    description:
      "Receive digital reports, recovery guidance and long-term monitoring even after returning to your home country.",
  },
];

const packages = [
  {
    duration: "1 Day",
    ideal: "Express Aesthetic Visit",
    isNew: true,
    treatments: (
      <>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Skin rejuvenation procedures</li>
          <li>Hair transplant consultation</li>
          <li>Weight loss assessment</li>
        </ul>
      </>
    ),
  },

  {
    duration: "7 Days",
    ideal: "Focused Treatment Program",
    isNew: true,
    treatments: (
      <>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Targeted hair or skin treatment</li>
          <li>Laser procedures</li>
          <li>Starter weight loss plan</li>
        </ul>
      </>
    ),
  },

  {
    duration: "14 Days",
    ideal: "Transformation Plan",
    isPopular: true,
    treatments: (
      <>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>FUE Hair Transplant</li>
          <li>Advanced skin package</li>
          <li>Recovery monitoring</li>
        </ul>
      </>
    ),
  },

  {
    duration: "30 Days",
    ideal: "Comprehensive Wellness Program",
    treatments: (
      <>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Medical weight loss program</li>
          <li>Multi-session treatments</li>
          <li>Integrated hair & skin care</li>
        </ul>
      </>
    ),
  },
];

export const TravelFriendlySection = () => (
  <section id="travel-plans" className="luxe-travel" aria-labelledby="travel-plans-title">
    <div className="luxe-travel__container">
      <header className="luxe-travel__intro">
        <p className="luxe-travel__eyebrow">DESIGNED FOR GLOBAL VISITORS</p>
        <h2 id="travel-plans-title">International Treatment Plans in India
          <span>Structured for Your Travel Schedule</span>
        </h2>
        <p>Kolors Luxe offers time-optimized treatment programs for international patients visiting India for hair transplantation, advanced skin treatments, and medical weight loss.</p>
        <p>Whether you are traveling for a short visit or planning an extended stay, our clinical team structures your procedures for maximum results within your available time frame.</p>
      </header>

      <div className="luxe-travel__plans">
        {packages.map((pkg) => (
          <article className="luxe-travel__plan" key={pkg.duration}>
            <div className="luxe-travel__badge-row">
              {(pkg.isPopular || pkg.isNew) && <span className="luxe-travel__badge">{pkg.isPopular ? "Most Popular" : "New"}</span>}
            </div>
            <h3>{pkg.duration}</h3>
            <p className="luxe-travel__plan-name">{pkg.ideal}</p>
            <div className="luxe-travel__treatments">{pkg.treatments}</div>
            <Button variant="heroOutline" size="sm" className="luxe-travel__book" asChild>
              <Link to="/book">Book Now</Link>
            </Button>
          </article>
        ))}
      </div>

      <div className="luxe-travel__features">
        {features.map(({ icon: Icon, title, description }) => (
          <div className="luxe-travel__feature" key={title}>
            <div className="luxe-travel__feature-heading">
              <span className="luxe-travel__icon"><Icon aria-hidden="true" size={26} strokeWidth={1.5} /></span>
              <h3>{title}</h3>
            </div>
            <p>{description}</p>
          </div>
        ))}
      </div>

      <div className="luxe-travel__cta">
        <Button variant="hero" size="xl" className="luxe-travel__explore" asChild>
          <Link to="/nri-packages">Explore NRI Packages</Link>
        </Button>
      </div>
    </div>
  </section>
);
