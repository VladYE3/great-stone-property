import Image from "next/image";

const slides = [
  "/img/all-images/Great%20Stone%20Photo/stone.jpg",
  "/img/all-images/Great%20Stone%20Photo/00-topview.jpg",
];

export function HeroSlider() {
  return (
    <div className="hero-media" aria-hidden="true">
      {slides.map((slide, index) => (
        <div className={`hero-slide hero-slide-${index + 1}`} key={slide}>
          <Image className="sharp" src={slide} alt="" fill sizes="100vw" quality={75} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} />
        </div>
      ))}
    </div>
  );
}