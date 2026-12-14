import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Award, Users, Building2, CalendarDays, Laptop, Video, Heart, MessageSquare, ClipboardCheck, Plane, Stethoscope, Check, ArrowRight, ChevronLeft, ChevronRight, Play, Star  } from "lucide-react";
import { CircleChevronUp, CircleChevronDown } from "lucide-react";
import { homeFaqs } from "@/data/homeFaqs";
import media from "@/config/media.json";
import { site } from "@/config/site";
const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    location: "California, USA",
    treatment: "Hair Transplant",
    rating: 5,
    text: "I researched clinics in the US for months, but the costs were astronomical. Kolors delivered exceptional results at a fraction of the price. The entire experience was world-class.",
    image: "/media/testimonials/portrait-4.webp",
    hasVideo: false,
  },
  {
    id: 2,
    name: "Priya Sharma",
    location: "London, UK",
    treatment: "Skin Rejuvenation",
    rating: 5,
    text: "The anti-ageing treatment I received at Kolors Chennai was phenomenal. The clinic was immaculate, staff professional, and results visible immediately. Highly recommend!",
    image: "/media/testimonials/portrait-2.webp",
    hasVideo: false,
  },
  {
    id: 3,
    name: "Vikram Patel",
    location: "Dubai, UAE",
    treatment: "Weight Loss Program",
    rating: 5,
    text: "Lost 15 kgs in my 3-week India visit. The personalized program and constant support made it achievable. The team understood my time constraints perfectly.",
    image: "/media/testimonials/portrait-3.webp",
    hasVideo: false,
  },
  {
    id: 4,
    name: "Anita Desai",
    location: "Toronto, Canada",
    treatment: "PRP + Hair Regrowth",
    rating: 5,
    text: "My hair loss was affecting my confidence for years. After PRP treatment at Kolors, I saw visible results in just 2 months. The pre-consultation via video call was so convenient!",
    image: "/media/testimonials/portrait-1.webp",
    hasVideo: false,
  },
];


const expertise=[{icon:Award,title:"Board-Certified Specialists",text:"Experienced, qualified doctors who provide personalised care across hair, skin and weight management."},{icon:Users,title:"Multidisciplinary Medical Care",text:"Coordinated treatment across specialties, with a consistent approach to your goals."},{icon:Building2,title:"Licensed Clinical Facilities",text:"Clinical facilities with coordinated patient care and established treatment protocols."}];
const treatments=[{title:"Weight Loss",image:"/media/home/service-weight.webp",text:"Doctor-guided weight management programmes that focus on sustainable and healthy changes.",href:"/kolors-body-glow"},{title:"Skin",image:"/media/home/service-skin.webp",text:"Personalised skin treatments to address concerns such as skin texture, clarity and overall skin health.",href:"/kolors-glow-hub"},{title:"Hair",image:"/media/home/service-hair.webp",text:"Advanced hair care solutions including hair transplantation and treatments for hair thinning.",href:"/kolors-hair-care"}];
const plans=[{title:"1 Day",text:"Doctor consultation and evaluation, ideal for a short visit."},{title:"7 Days",text:"Consultation, assessment and selected treatments planned within a week."},{title:"14 Days",text:"A structured treatment plan with procedures and follow-up care during a two-week stay."},{title:"30 Days",text:"A multi-step care plan with treatment, monitoring and review over a longer stay."}];
const support=[{icon:Laptop,title:"Online Specialist Consultation",text:"Discuss your concerns and explore suitable options."},{icon:CalendarDays,title:"Coordinated Appointment Scheduling",text:"Get a clear schedule aligned with your travel plans."},{icon:Video,title:"Virtual Medical Assessment",text:"Share your history and reports for preliminary review."},{icon:Heart,title:"Post-Treatment Follow-Up",text:"Continued guidance and care support after treatment."}];
const journey=[
 {icon:MessageSquare,title:"Initial Enquiry",text:"Connect through WhatsApp, our website or a referral."},
 {icon:Laptop,title:"Video Consultation",text:"Discuss your concerns and medical history with a doctor."},
 {icon:ClipboardCheck,title:"Medical Review & Estimate",text:"Review suitability, recommended options and estimated costs."},
 {icon:CalendarDays,title:"Personalised Treatment Plan",text:"Plan suitable procedures around your goals and travel dates."},
 {icon:Plane,title:"Travel to India",text:"Coordinate appointments, stay and optional airport pickup."},
 {icon:Building2,title:"In-Clinic Assessment",text:"Confirm your assessment and final treatment plan."},
 {icon:Stethoscope,title:"Treatment & Progress Review",text:"Receive planned care and review progress before departure."},
 {icon:Heart,title:"Follow-Up Care",text:"Stay connected for recovery guidance after returning home."}
];
type StoryItem = { id: string; poster: string; title: string };
function StoryVideo({item,active,onActivate}:{item:StoryItem;active:boolean;onActivate:()=>void}) {
 return <div className="lx-story">{active ? <iframe
   src={`https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&rel=0&playsinline=1`}
   title={item.title} width="315" height="560"
   referrerPolicy="strict-origin-when-cross-origin"
   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
   allowFullScreen /> : <><img className="lx-story-poster" src={item.poster} alt={item.title} width="540" height="960" loading="lazy" decoding="async"/>
   <button type="button" onClick={onActivate} aria-label={`Play ${item.title}`}><span className="lx-play"><Play size={24} fill="currentColor" aria-hidden="true"/></span><span className="lx-watch"><Play size={12} fill="currentColor" aria-hidden="true"/> Watch Story</span></button></>}</div>;
}
export default function HomeRedesign(){const [quote,setQuote]=useState(0);const [activeVideo,setActiveVideo]=useState<string|null>(null);const categories=Object.keys(homeFaqs);const [category,setCategory]=useState(categories[0]);const [all,setAll]=useState(false);const videoTrack=useRef<HTMLDivElement>(null);const t=testimonials[quote];const faqs=homeFaqs[category as keyof typeof homeFaqs];// Confirmed links supplied in this conversation. Update IDs here to change stories.
const videos: StoryItem[] = [
 {id:"DUE43Qk71A8",poster:media["hair-care"].poster,title:"Hair care patient story"},
 {id:"crVHSBNL_6Y",poster:media.home.poster,title:"International patient story"},
 {id:"GZax5ImXzMg",poster:media["body-glow"].poster,title:"Body Glow patient story"},
 {id:"c8ceEoQi1lU",poster:media["glow-hub"].poster,title:"Glow Hub patient story"}
];
const quoteTouch = useRef<{ x: number; y: number } | null>(null);
return (<>
<section className="lx-hero"><img src="/media/home/hero-redesign.webp" alt="" aria-hidden="true" fetchPriority="high" width="1536" height="1024"/><div className="lx-container lx-hero-copy"><span className="lx-eyebrow">International Patient Care</span><h1>Hair. Skin. Weight Care.<br/>Planned Around You.</h1><p>Explore hair transplantation, skin treatments and doctor-supervised weight management in India.</p><a className="lx-button" href={site.phoneHref}>Connect With Our Care Team <ArrowRight size={18} aria-hidden="true"/></a></div></section>
<section className="lx-section"><div className="lx-container"><h2 className="lx-title">Expertise. Coordination. Personalised Care.</h2><div className="lx-three">{expertise.map(e=><article className="lx-card lx-expertise" key={e.title}><e.icon size={29} strokeWidth={1.5} aria-hidden="true"/><h3>{e.title}</h3><p>{e.text}</p></article>)}</div></div></section>
<section className="lx-section lx-treatment-section"><div className="lx-container"><h2 className="lx-title">Your Treatment Focus. Our Expertise.</h2><div className="lx-three">{treatments.map(t=><article className="lx-treatment" key={t.title}><img src={t.image} alt={`${t.title} care at Kolors Luxe`} width="600" height="360" loading="lazy"/><div><h3>{t.title}</h3><p>{t.text}</p><Link to={t.href}>Learn More <ArrowRight size={15} aria-hidden="true"/></Link></div></article>)}</div></div></section>
<section className="lx-section lx-tint"><div className="lx-container"><div className="lx-heading"><h2>International Treatment Plans in India,<br/>Structured for Your Travel Schedule.</h2><p>Flexible treatment planning for international patients, with clear scheduling, travel coordination and ongoing care support.</p></div><div className="lx-four">{plans.map(p=><article className="lx-card" key={p.title}><div className="lx-icon-title"><CalendarDays size={23} aria-hidden="true"/><h3>{p.title}</h3></div><p>{p.text}</p></article>)}</div><div className="lx-four lx-support">{support.map(s=><article key={s.title}><s.icon size={25} aria-hidden="true"/><div><h3>{s.title}</h3><p>{s.text}</p></div></article>)}</div><p className="lx-plan-note">Treatment suitability and scheduling are confirmed following consultation.</p><div className="lx-centre lx-plan-actions"><Link className="lx-button" to="/kolors-travel-information">Explore NRI Packages <ArrowRight size={17} aria-hidden="true"/></Link><Link className="lx-button lx-button-outline" to="/book">Book Now <ArrowRight size={17} aria-hidden="true"/></Link></div></div></section>
{/* <section className="lx-section"><div className="lx-container"><div className="lx-section-head"><h2>Patient Stories, Personal Experiences.</h2><div className="lx-arrows"><button type="button" aria-label="Previous patient story" onClick={()=>setQuote(current=>(current-1+testimonials.length)%testimonials.length)}><ChevronLeft size={20}/></button><button type="button" aria-label="Next patient story" onClick={()=>setQuote(current=>(current+1)%testimonials.length)}><ChevronRight size={20}/></button></div></div><figure
  className="lx-quote"
  style={{ touchAction: "pan-y pinch-zoom" }}
  onTouchStart={(event) => {
    if (event.touches.length !== 1) { quoteTouch.current = null; return; }
    const touch = event.touches[0];
    quoteTouch.current = { x: touch.clientX, y: touch.clientY };
  }}
  onTouchEnd={(event) => {
    const start = quoteTouch.current;
    quoteTouch.current = null;
    if (!start) return;

    const touch = event.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) < 45 || Math.abs(dx) <= Math.abs(dy)) return;

    setQuote((current) =>
      (current + (dx < 0 ? 1 : -1) + testimonials.length) %
      testimonials.length
    );
  }}
  onTouchCancel={() => {
    quoteTouch.current = null;
  }}
><div><div className="lx-stars" aria-label={`${t.rating} out of 5 stars`}>{Array.from({length:t.rating},(_,i)=><Star key={i} size={16} fill="currentColor" aria-hidden="true"/>)}</div><blockquote>{t.text}</blockquote><figcaption><strong>{t.name}</strong><span>{t.location} — {t.treatment}</span></figcaption></div><img draggable={false} style={{ userSelect: "none" }} src={t.image} alt={t.name} width="400" height="300" loading="lazy"/></figure></div></section> */}
<section className="lx-section lx-tint lx-journey-section"><div className="lx-container"><div className="lx-heading"><h2>Your Journey with Kolors Luxe</h2><p>From your first enquiry to treatment and ongoing care.</p></div><div className="lx-journey-flow"><h3 className="lx-journey-phase lx-journey-phase--before">Before You Travel</h3><ol className="lx-journey-connected" aria-label="Your eight-step care journey">{journey.map((step,i)=><li className={`lx-journey-step lx-journey-step--${i+1}`} key={step.title}><span className="lx-step-number">{String(i+1).padStart(2,"0")}</span><step.icon size={34} strokeWidth={1.5} aria-hidden="true"/><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol><h3 className="lx-journey-phase lx-journey-phase--after">In India &amp; After Your Visit</h3></div><p className="lx-journey-note">Your care plan and timelines are confirmed following clinical assessment.</p></div></section>
<section className="lx-section"><div className="lx-container"><div className="lx-section-head"><div><span className="lx-eyebrow lx-video-eyebrow">Video Testimonials</span><h2>Hear Our Customer's Experience</h2></div><div className="lx-arrows"><button type="button" aria-label="Previous videos" onClick={()=>videoTrack.current?.scrollBy({left:-300,behavior:"smooth"})}><ChevronLeft size={20}/></button><button type="button" aria-label="Next videos" onClick={()=>videoTrack.current?.scrollBy({left:300,behavior:"smooth"})}><ChevronRight size={20}/></button></div></div><p className="lx-subtitle">Real stories from real patients who trusted us for safe, advanced, and comfortable care.</p><div className="lx-videos" ref={videoTrack}>{videos.map(v=><StoryVideo key={v.id} item={v} active={activeVideo===v.id} onActivate={()=>setActiveVideo(v.id)}/>)}</div></div></section>
<section className="lx-section lx-faq-section" id="faqs"><div className="lx-container"><h2 className="lx-title">Frequently Asked Questions.</h2><div className="lx-faq-grid"><nav aria-label="FAQ categories" className="lx-faq-categories"><span className="lx-faq-topics">Browse Topics</span>{categories.map(c=><button type="button" key={c} aria-pressed={category===c} onClick={()=>{setCategory(c);setAll(false);}}>{c}</button>)}</nav><div className="lx-faq-list">{(all?faqs:faqs.slice(0,5)).map((f,i)=><details key={`${category}-${i}`}><summary>{f.question}</summary><div className="lx-faq-answer">{f.answer}</div></details>)}<div className="lx-faq-bottom">{faqs.length>5&&<button className="lx-more" type="button" onClick={()=>setAll(!all)}>{all?"Show fewer questions":"Show more questions"}{all ? (
  <CircleChevronUp size={20} strokeWidth={1.6} style={{ width: 20, height: 20, flexShrink: 0, display: "block" }} aria-hidden="true" />
) : (
  <CircleChevronDown size={20} strokeWidth={1.6} style={{ width: 20, height: 20, flexShrink: 0, display: "block" }} aria-hidden="true" />
)}</button>}<span className="lx-faq-count">Showing {all?faqs.length:Math.min(5,faqs.length)} of {faqs.length} questions</span></div></div></div></div></section>
</>);
}
