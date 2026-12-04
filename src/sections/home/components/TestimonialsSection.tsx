import "@/styles/pages/home.css";
import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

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

export const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = testimonials[currentIndex];
  const move = (step: number) => setCurrentIndex(index => (index + step + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="luxe-stories" aria-labelledby="luxe-stories-title">
      <div className="luxe-stories__container">
        <header className="luxe-stories__header">
          <div>
            <p className="luxe-stories__eyebrow">SUCCESS STORIES</p>
            <h2 id="luxe-stories-title">Patient Stories, Personal Experiences</h2>
            <p className="luxe-stories__intro">Hear from international patients who chose Kolors Luxe.</p>
          </div>
          <div className="luxe-stories__arrows">
            <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial"><ChevronLeft size={20} aria-hidden="true" /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next testimonial"><ChevronRight size={20} aria-hidden="true" /></button>
          </div>
        </header>

        <div className="luxe-stories__carousel" role="region" aria-roledescription="carousel" aria-label="Patient stories">
          <div className="luxe-stories__panel">
            <div className="luxe-stories__copy" aria-live="polite" aria-atomic="true">
              <span className="luxe-stories__stars" role="img" aria-label={`${current.rating} out of 5 stars`}>
                {Array.from({ length: current.rating }, (_, i) => <Star key={i} size={18} fill="currentColor" aria-hidden="true" />)}
              </span>
              <blockquote>“{current.text}”</blockquote>
              <div className="luxe-stories__author">
                <p className="luxe-stories__name">{current.name}</p>
                <p className="luxe-stories__details">{current.location} · {current.treatment}</p>
              </div>
            </div>
            <figure className="luxe-stories__portrait">
              <img src={current.image} alt={current.name} width={480} height={420} decoding="async" loading="lazy" />
            </figure>
          </div>

        </div>
      </div>
    </section>
  );
};
