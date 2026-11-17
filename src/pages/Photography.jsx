import { photos } from "../data/photos";
import { FadeSection } from "../components/MainPage/FadeSection";

export const Photography = () => (
  <FadeSection>
    <section className="content-section photography">
      <h1 className="section-title">// photography</h1>
      <div className="gallery">
        {photos.map((p) => (
          <img
            key={p.id}
            src={p.src}
            alt={p.alt}
            width={p.width}
            height={p.height}
            loading="lazy"
          />
        ))}
      </div>
    </section>
  </FadeSection>
);
