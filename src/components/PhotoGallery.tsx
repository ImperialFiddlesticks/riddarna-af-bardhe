import { useState } from "react";
import { Dialog } from "radix-ui";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type GalleryPhoto = {
  src: string;
  alt: string;
  /** CSS object-position for the cropped thumbnail, e.g. "center 85%" */
  position?: string;
};

type PhotoGalleryProps = {
  photos: GalleryPhoto[];
  /** Classes for the grid that holds the thumbnails */
  gridClassName?: string;
  /** Classes for each thumbnail image */
  thumbClassName?: string;
};

/**
 * Grid of thumbnails. Clicking one opens a larger version in a modal
 * (fitted to the screen, never full size), with previous/next and a caption.
 */
export function PhotoGallery({
  photos,
  gridClassName,
  thumbClassName,
}: PhotoGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const current = openIndex === null ? null : photos[openIndex];
  const many = photos.length > 1;

  const step = (delta: number) =>
    setOpenIndex((i) =>
      i === null ? i : (i + delta + photos.length) % photos.length,
    );

  return (
    <>
      <div className={gridClassName}>
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            className="gallery-thumb"
            onClick={() => setOpenIndex(i)}
            aria-label={`Visa större: ${photo.alt}`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              style={{ objectPosition: photo.position }}
              className={thumbClassName}
            />
          </button>
        ))}
      </div>

      <Dialog.Root
        open={current !== null}
        onOpenChange={(open) => !open && setOpenIndex(null)}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="lightbox-overlay" />
          <Dialog.Content
            className="lightbox"
            aria-describedby={undefined}
            onKeyDown={(e) => {
              if (!many) return;
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
          >
            {current && (
              <>
                <Dialog.Title className="sr-only">{current.alt}</Dialog.Title>
                <img
                  src={current.src}
                  alt={current.alt}
                  className="lightbox-image"
                />
                <p className="lightbox-caption">
                  {current.alt}
                  {many && (
                    <span className="lightbox-count">
                      {(openIndex ?? 0) + 1} / {photos.length}
                    </span>
                  )}
                </p>
                {many && (
                  <>
                    <button
                      type="button"
                      className="lightbox-nav lightbox-prev"
                      onClick={() => step(-1)}
                      aria-label="Föregående bild"
                    >
                      <ChevronLeft aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="lightbox-nav lightbox-next"
                      onClick={() => step(1)}
                      aria-label="Nästa bild"
                    >
                      <ChevronRight aria-hidden="true" />
                    </button>
                  </>
                )}
                <Dialog.Close className="lightbox-close" aria-label="Stäng">
                  <X aria-hidden="true" />
                </Dialog.Close>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
