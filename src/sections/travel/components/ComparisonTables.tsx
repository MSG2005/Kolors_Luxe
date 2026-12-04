import { useRef, useState } from "react";
import { Plane, Cross, Scale, Sparkles, Sprout, CheckCircle2, MinusCircle } from "lucide-react";
const treatmentOnlyData = [
  {
    feature: "Starting Price",
    slimming: "Custom Quote",
    skin: "Custom Quote",
    hair: "Custom Quote",
  },
  {
    feature: "Initial Consultation",
    slimming: "Included",
    skin: "Included",
    hair: "Included",
  },
  {
    feature: "Treatment Focus",
    slimming: "Fat Reduction & Body Contouring",
    skin: "Skin Rejuvenation & Correction",
    hair: "Hair Transplantation",
  },
  {
    feature: "Procedures Included",
    slimming: "Based on Assessment",
    skin: "Based on Assessment",
    hair: "Based on Assessment",
  },
  {
    feature: "Customization Level",
    slimming: "High",
    skin: "High",
    hair: "High",
  },
  {
    feature: "Treatment Duration",
    slimming: "1-4 Weeks",
    skin: "1-2 Weeks",
    hair: "1-3 Days",
  },
  {
    feature: "Monitoring & Tracking",
    slimming: "Weekly Progress",
    skin: "During Treatment",
    hair: "Post-Procedure",
  },
  {
    feature: "Post-Treatment Care",
    slimming: "Detailed Guidelines",
    skin: "Skincare Regimen",
    hair: "Recovery Protocol",
  },
  {
    feature: "Follow-Ups",
    slimming: "Virtual Sessions",
    skin: "Virtual Sessions",
    hair: "Virtual Sessions",
  },
  {
    feature: "Ideal For",
    slimming: "Long-term Transformation",
    skin: "Targeted Skin Goals",
    hair: "Permanent Solutions",
  },
];

const treatmentTravelData = [
  {
    feature: "Starting Price",
    slimming: "Custom Quote",
    skin: "Custom Quote",
    hair: "Custom Quote",
  },
  {
    feature: "Treatment Included",
    slimming: "Full Program",
    skin: "Full Program",
    hair: "Full Program",
  },
  {
    feature: "Accommodation Duration",
    slimming: "7-28 Nights",
    skin: "5-14 Nights",
    hair: "3-7 Nights",
  },
  {
    feature: "Meals",
    slimming: "Diet Plan Included",
    skin: "Breakfast Included",
    hair: "Breakfast Included",
  },
  {
    feature: "Airport Transfers",
    slimming: "Round Trip",
    skin: "Round Trip",
    hair: "Round Trip",
  },
  {
    feature: "Local Assistance",
    slimming: "Dedicated Coordinator",
    skin: "Dedicated Coordinator",
    hair: "Dedicated Coordinator",
  },
  {
    feature: "Language Support",
    slimming: "English & More",
    skin: "English & More",
    hair: "English & More",
  },
  {
    feature: "Recovery & Wellness",
    slimming: "Wellness Activities",
    skin: "Relaxation Options",
    hair: "Comfort Stay",
  },
  {
    feature: "City Experience",
    slimming: "Available",
    skin: "Available",
    hair: "Available",
  },
  {
    feature: "Follow-Ups",
    slimming: "In-Person + Virtual",
    skin: "In-Person + Virtual",
    hair: "In-Person + Virtual",
  },
  {
    feature: "Ideal For",
    slimming: "Complete Transformation Journey",
    skin: "Wellness Retreat",
    hair: "Quick & Comprehensive",
  },
];

interface ComparisonTableProps {
  title: string;
  subtitle: string;
  data: typeof treatmentOnlyData;
  columns: { key: string; label: string }[];
}

const headings=[{icon:Scale,label:"Slimming",key:"slimming"},{icon:Sparkles,label:"Skin Treatments",key:"skin"},{icon:Sprout,label:"Hair Transplantation",key:"hair"}] as const;
export default function ComparisonTables(){const [active,setActive]=useState(0);const refs=useRef<(HTMLButtonElement|null)[]>([]);const rows=active===0?treatmentOnlyData:treatmentTravelData;return <section className="tp-section tp-compare" id="compare-packages" aria-labelledby="tp-compare-title"><div className="tp-container"><div className="tp-heading"><h2 id="tp-compare-title">Compare Our Packages</h2><p>Detailed comparison to help you make the right choice.</p></div><div className="tp-tabs" role="tablist" aria-label="Package type">{["Treatment Only","Treatment + Travel"].map((label,i)=><button key={label} type="button" role="tab" id={`tp-tab-${i}`} aria-selected={active===i} aria-controls={`tp-panel-${i}`} tabIndex={active===i?0:-1} ref={el=>{refs.current[i]=el;}} onClick={()=>setActive(i)} onKeyDown={e=>{let next=active;if(e.key==="ArrowRight"||e.key==="ArrowLeft")next=1-active;else if(e.key==="Home")next=0;else if(e.key==="End")next=1;else return;e.preventDefault();setActive(next);refs.current[next]?.focus();}}>{i===0?<Cross size={21} aria-hidden="true"/>:<Plane size={21} aria-hidden="true"/>}{label}</button>)}</div><div role="tabpanel" id={`tp-panel-${active}`} aria-labelledby={`tp-tab-${active}`} className="tp-table-scroll" tabIndex={0}><table className="tp-table"><caption className="tp-sr-only">{active===0?"Treatment Only":"Treatment + Travel"} package comparison</caption><thead><tr><th scope="col">Feature</th>{headings.map(h=><th scope="col" key={h.key}><h.icon size={28} strokeWidth={1.5} aria-hidden="true"/><span>{h.label}{active===1?" + Travel":""}</span></th>)}</tr></thead><tbody>{rows.map(row=><tr key={row.feature}><th scope="row">{row.feature}</th>{headings.map(h=><td key={h.key}>{row[h.key]==="Included"&&<CheckCircle2 size={16} aria-hidden="true"/>}{row[h.key]==="Not Included"&&<MinusCircle size={16} aria-hidden="true"/>}{row[h.key]}</td>)}</tr>)}</tbody></table></div><p className="tp-caption">{active===0?"Select Treatment + Travel to compare travel support and accommodation.":"Final inclusions are confirmed in your personalised quote."}</p></div></section>}
