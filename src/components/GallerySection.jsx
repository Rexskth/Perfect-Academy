import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Section from './Section';

function formatCaption(imagePath) {
  const file = imagePath.split('/').pop() || 'Academy Image';
  return file.replace(/\.[a-zA-Z0-9]+$/, '').replace(/[-_]/g, ' ').replace(/\s+/g, ' ').trim();
}

function GallerySection({ images }) {
  const [activeIndex, setActiveIndex] = useState(-1);
  const hasImages = images.length > 0;

  useEffect(() => {
    if (activeIndex < 0) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveIndex(-1);
      }
      if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % images.length);
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, images.length]);

  return (
    <Section
      id="gallery"
      title="Gallery"
      subtitle="Real classroom moments and achievements at Perfect Academy."
      className="bg-white"
    >
      {!hasImages && <p className="text-center text-slate-600">Add photos in the public folder to show them here.</p>}

      {hasImages && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((imagePath, index) => {
            const caption = formatCaption(imagePath);
            return (
              <button
                key={imagePath}
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 text-left shadow-soft transition duration-300 hover:-translate-y-1"
                aria-label={`Open ${caption}`}
              >
                <img
                  src={encodeURI(imagePath)}
                  alt={caption}
                  loading="lazy"
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </button>
            );
          })}
        </div>
      )}

      {activeIndex >= 0 && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setActiveIndex(-1)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            onClick={() => setActiveIndex(-1)}
            aria-label="Close preview"
          >
            <X size={22} />
          </button>

          <button
            type="button"
            className="absolute left-3 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={22} />
          </button>

          <figure
            className="max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-white/20 bg-white"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={encodeURI(images[activeIndex])}
              alt={formatCaption(images[activeIndex])}
              className="max-h-[80vh] w-full object-contain"
            />
          </figure>

          <button
            type="button"
            className="absolute right-3 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((prev) => (prev + 1) % images.length);
            }}
            aria-label="Next image"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </Section>
  );
}

export default GallerySection;
