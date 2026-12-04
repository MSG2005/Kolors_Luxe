import "@/styles/pages/home.css";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

type VideoItem = { title: string; id: string };
const videos: VideoItem[] = [
  { title: "Patient Experience 1", id: "DUE43Qk71A8" },
  { title: "Patient Experience 2", id: "crVHSBNL_6Y" },
  { title: "Patient Experience 3", id: "GZax5ImXzMg" },
  { title: "Patient Experience 4", id: "c8ceEoQi1lU" },
];

const VideoCarousel = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const hovered = useRef(false);
  const focused = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [positionCount, setPositionCount] = useState(1);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);

  const navigate = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement | undefined;
    if (!card) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: card.offsetLeft - (track.firstElementChild as HTMLElement).offsetLeft, behavior: reducedMotion ? "auto" : "smooth" });
    setActiveIndex(index);
  }, []);

  // The active position represents the first visible card. On desktop the
  // final position shows the last three cards; smaller screens show fewer.
  const lastIndex = useCallback(() => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const visible = Math.max(1, Math.round((track.clientWidth + gap) / (card.offsetWidth + gap)));
    return Math.max(0, videos.length - visible);
  }, []);

  const move = useCallback((step: number) => {
    setPlayingIndex(null);
    const last = lastIndex();
    navigate((activeIndex + step + last + 1) % (last + 1));
  }, [activeIndex, lastIndex, navigate]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const sync = () => {
      setPositionCount(lastIndex() + 1);
      const card = track.firstElementChild as HTMLElement | null;
      if (!card) return;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      setActiveIndex(Math.min(lastIndex(), Math.round(track.scrollLeft / (card.offsetWidth + gap))));
    };
    const observer = new ResizeObserver(sync);
    observer.observe(track);
    track.addEventListener("scroll", sync, { passive: true });
    return () => { observer.disconnect(); track.removeEventListener("scroll", sync); };
  }, [lastIndex]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (!hovered.current && !focused.current && playingIndex === null && !document.hidden && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) move(1);
    }, 6000);
    return () => window.clearInterval(interval);
  }, [move, playingIndex]);



  return (
    <section className="luxe-videos" aria-labelledby="luxe-videos-title"
      onPointerEnter={event => { if (event.pointerType === "mouse") hovered.current = true; }}
      onPointerLeave={() => { hovered.current = false; }}
      onFocusCapture={() => { focused.current = true; }}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) focused.current = false; }}>
      <div className="luxe-videos__container">
        <header className="luxe-videos__header">
          <div>
            <p className="luxe-videos__eyebrow">VIDEO TESTIMONIALS</p>
            <h2 id="luxe-videos-title">Hear Our Customer&apos;s Experience</h2>
            <p className="luxe-videos__intro">Real stories from real patients who trusted us for safe, advanced, and comfortable care.</p>
          </div>
          <div className="luxe-videos__arrows">
            <button type="button" onClick={() => move(-1)} aria-label="Previous video" aria-controls="luxe-video-track"><ChevronLeft size={22} aria-hidden="true" /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next video" aria-controls="luxe-video-track"><ChevronRight size={22} aria-hidden="true" /></button>
          </div>
        </header>
        <div id="luxe-video-track" className="luxe-videos__track" ref={trackRef} role="region" aria-label="Patient experience videos" aria-roledescription="carousel">
          {videos.map((item, index) => (
            <article className="luxe-videos__card" key={item.id} aria-label={`${index + 1} of ${videos.length}: ${item.title}`}>
              {playingIndex === index ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&playsinline=1&rel=0`}
                  title={item.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  style={{ display: "block", width: "100%", height: "100%", border: 0 }}
                />
              ) : (
                <>
                  <img
                    src={`https://i.ytimg.com/vi/${item.id}/maxresdefault.jpg`}
                    alt="" loading="lazy" decoding="async" className="luxe-videos__thumbnail"
                    onError={event => {
                      const fallback = `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`;
                      if (event.currentTarget.src !== fallback) event.currentTarget.src = fallback;
                    }}
                  />
                  <button type="button" className="luxe-videos__play" onClick={() => setPlayingIndex(index)} aria-label={`Play ${item.title}`}>
                    <span className="luxe-videos__play-circle"><Play size={25} fill="currentColor" aria-hidden="true" /></span>
                    <span className="luxe-videos__watch"><Play size={15} fill="currentColor" aria-hidden="true" /> Watch Story</span>
                  </button>
                </>
              )}
            </article>
          ))}
        </div>
        <div className="luxe-videos__pagination" role="group" aria-label="Choose carousel position">
          {videos.map((item, index) => index < positionCount && (
            <button type="button" key={item.id} aria-label={`Show videos starting at ${index + 1}`} aria-pressed={activeIndex === index} onClick={() => { setPlayingIndex(null); navigate(index); }}><span /></button>
          ))}
        </div>
      </div>
    </section>
  );
};
export default VideoCarousel;
