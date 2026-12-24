import { useState } from "react";

export default function ShimmerImage({
  src,
  alt = "",
  className = "",
  wrapperClassName = "",
  aspectRatio = "aspect-[16/10]",
  objectFit = "object-cover",
  fallback = "/assets/hero/hero-construction-chemicals.png",
  loading = "lazy"
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div
      className={`quicktech-shimmer-wrapper relative overflow-hidden bg-[#F5F4F0] ${aspectRatio} ${wrapperClassName}`}
    >
      {/* Shimmer pulse effect placeholder while loading */}
      {!loaded && !error && (
        <div className="quicktech-shimmer absolute inset-0 z-10" />
      )}

      <img
        src={error ? fallback : src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setError(true);
          setLoaded(true);
        }}
        className={`quicktech-shimmer-image w-full h-full ${objectFit} transition-all duration-700 ease-out ${
          loaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
        } ${className}`}
      />
    </div>
  );
}
