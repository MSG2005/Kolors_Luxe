import media from "@/config/media.json";
import { useRef, useState } from "react";
import type { SyntheticEvent } from "react";

const benefits = [
  "Personalized skin analysis and treatment planning",
  "Expert care for dullness, uneven tone, and texture",
  "Support for healthier, smoother, and radiant-looking skin",
];

function VideoSection() {
  const [videoError, setVideoError] = useState<string>("");

  const mainVideoRef = useRef<HTMLVideoElement>(null);
  const backgroundVideoRef = useRef<HTMLVideoElement>(null);

  const videoPath = media["glow-hub"].video;

  const syncBackgroundVideo = () => {
    const mainVideo = mainVideoRef.current;
    const backgroundVideo = backgroundVideoRef.current;

    if (!mainVideo || !backgroundVideo) return;

    if (Math.abs(backgroundVideo.currentTime - mainVideo.currentTime) > 0.15) {
      backgroundVideo.currentTime = mainVideo.currentTime;
    }

    backgroundVideo.playbackRate = mainVideo.playbackRate;
  };

  const handlePlay = async () => {
    const backgroundVideo = backgroundVideoRef.current;

    if (!backgroundVideo) return;

    syncBackgroundVideo();

    try {
      await backgroundVideo.play();
    } catch (error) {
      console.error("Background video could not play:", error);
    }
  };

  const handlePause = () => {
    backgroundVideoRef.current?.pause();
  };

  const handleEnded = () => {
    const backgroundVideo = backgroundVideoRef.current;

    if (!backgroundVideo) return;

    backgroundVideo.pause();
    backgroundVideo.currentTime = 0;
  };

  const handleVideoError = (event: SyntheticEvent<HTMLVideoElement>) => {
    const videoElement = event.currentTarget;
    const error = videoElement.error;

    console.error("Requested video:", videoElement.currentSrc);
    console.error("Video error code:", error?.code);
    console.error("Video error message:", error?.message);

    if (error?.code === 2) {
      setVideoError("Video file was not found. Check the path and filename.");
      return;
    }

    if (error?.code === 3 || error?.code === 4) {
      setVideoError(
        "The video format is unsupported. Convert it to H.264 MP4 with AAC audio.",
      );
      return;
    }

    setVideoError("Video failed to load.");
  };

  return (
    <section className="weight-loss-video-section">
      <div className="container mobile-padding">
        <div className="weight-loss-grid">
          <div className="weight-loss-video-column">
            <div className="weight-loss-video-wrapper">
              {/* Blurred background video */}
              <img
                width="540"
                height="960"
                className="weight-loss-video-background"
                src={media["glow-hub"].poster}
                alt=""
                loading="lazy"
                decoding="async"
                aria-hidden="true"
              />

              {/* Main complete video */}
              <video
                ref={mainVideoRef}
                poster={media["glow-hub"].poster}
                aria-label="Treatment overview video"
                className="weight-loss-video"
                src={videoPath}
                controls
                preload="none"
                playsInline
                onLoadedMetadata={() => {
                  setVideoError("");
                  syncBackgroundVideo();
                }}
                onPlay={handlePlay}
                onPause={handlePause}
                onSeeking={syncBackgroundVideo}
                onSeeked={syncBackgroundVideo}
                onTimeUpdate={syncBackgroundVideo}
                onRateChange={syncBackgroundVideo}
                onEnded={handleEnded}
                onError={handleVideoError}
              >
                Your browser does not support HTML video.
              </video>

              {videoError && (
                <div className="video-error-message">
                  <p>{videoError}</p>
                </div>
              )}
            </div>
          </div>

          <div className="weight-loss-content">
            <h2 className="mobile-heading weight-loss-title">
              Reveal Healthier, Brighter Skin With Expert Care
            </h2>

            <p className="weight-loss-description">
              Discover personalized skin treatments designed to improve texture,
              clarity, hydration, and overall skin health with expert guidance
              and consistent care.
            </p>

            <ul className="weight-loss-benefits">
              {benefits.map((benefit) => (
                <li key={benefit}>
                  <span className="benefit-icon">✓</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VideoSection;
