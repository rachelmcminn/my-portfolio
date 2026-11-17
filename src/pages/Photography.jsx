import { photos } from "../data/photos";
import { FadeSection } from "../components/MainPage/FadeSection";

const SIZES = "(min-width: 1024px) 33vw, (min-width: 600px) 50vw, 100vw";

export const Photography = () => (
  <FadeSection>
    <section className="content-section photography">
      <h1 className="section-title">// photography</h1>
      <div style={{ marginLeft: "16px" }}>
        <p>most photos are taken on my olympus film camera [WIP]</p>
      </div>

      <div className="gallery">
        {photos.map(({ id, alt, picture }) => (
          <picture key={id}>
            {Object.entries(picture.sources).map(([format, srcSet]) => (
              <source
                key={format}
                type={`image/${format}`}
                srcSet={srcSet}
                sizes={SIZES}
              />
            ))}
            <img
              src={picture.img.src}
              width={picture.img.w}
              height={picture.img.h}
              alt={alt}
              loading="lazy"
              decoding="async"
            />
          </picture>
        ))}
      </div>
    </section>
  </FadeSection>
);
