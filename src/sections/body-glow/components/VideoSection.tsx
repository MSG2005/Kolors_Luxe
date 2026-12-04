import { Check, Play } from "lucide-react";
import { useState } from "react";
import "../../../styles/pages/body-glow.css";

const benefits = [
  "Personalized weight loss assessment",
  "Expert-guided slimming sessions",
  "Healthy inch loss and body transformation",
];

export default function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="luxe-care-video" aria-labelledby="luxe-care-video-title">
      <div className="luxe-care-video__inner">
        <div className="luxe-care-video__card">
          <div className="luxe-care-video__frame">
            {playing ? (
              <iframe className="luxe-care-video__player"
                src="https://www.youtube-nocookie.com/embed/GZax5ImXzMg?autoplay=1&rel=0&playsinline=1"
                title="Kolors guided weight loss care — YouTube video"
                width="315" height="560"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen />
            ) : (
              <button className="luxe-care-video__preview" type="button"
                aria-label="Play Kolors guided weight loss care video" onClick={() => setPlaying(true)}>
                <img src="https://i.ytimg.com/vi/GZax5ImXzMg/hqdefault.jpg"
                  alt="Kolors guided weight loss care video thumbnail" width="480" height="360"
                  loading="lazy" decoding="async" />
                <span className="luxe-care-video__play"><Play size={24} fill="currentColor" aria-hidden="true" /></span>
                <span className="luxe-care-video__watch"><Play size={13} fill="currentColor" aria-hidden="true" />Watch Story</span>
              </button>
            )}
          </div>
        </div>
        <div className="luxe-care-video__copy">
          <h2 id="luxe-care-video-title">Transform Your Body With Guided Weight Loss Care</h2>
          <p>Watch how Kolors weight loss programs help people reduce weight with expert guidance, personalized plans, and consistent support for long-term healthy results.</p>
          <ul>
            {benefits.map((benefit) => <li key={benefit}><span className="luxe-care-video__check"><Check size={18} aria-hidden="true" /></span><span>{benefit}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
