import { useState } from "react";
import { Check, Play } from "lucide-react";
import media from "@/config/media.json";
import "../../../styles/pages/hair-care.css";

const VIDEO_ID = "DUE43Qk71A8";
const points = [
  "Detailed hair and scalp assessment",
  "Customized hairline and transplant planning",
  "Expert guidance from consultation to recovery",
];

export default function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="hp-section">
      <div className="hp-container hp-video-grid">
        <div className="hp-video-column">
          <div className="hp-video-frame">
            {playing ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1`}
                title="Kolors hair care patient story"
                width="315"
                height="560"
                style={{ display: "block", width: "100%", height: "100%", border: 0 }}
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <>
                <img
                  src={media["hair-care"].poster}
                  alt="Kolors hair care patient story thumbnail"
                  width="540"
                  height="960"
                  loading="lazy"
                  decoding="async"
                  style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                />
                <button
                  className="hp-video-cover"
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label="Play hair care patient story"
                >
                  <span className="hp-play">
                    <Play size={25} fill="currentColor" aria-hidden="true" />
                  </span>
                  <span className="hp-watch">
                    <Play size={12} fill="currentColor" aria-hidden="true" /> Watch Story
                  </span>
                </button>
              </>
            )}
          </div>
        </div>
        <div className="hp-video-copy">
          <h2>Restore Your Hair With Advanced Hair Transplant Care</h2>
          <p>
            Explore personalized hair transplant solutions designed to address
            hair thinning and hair loss with expert planning, precise techniques,
            and dedicated post-treatment support.
          </p>
          <ul>
            {points.map((point) => (
              <li key={point}>
                <Check size={17} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
