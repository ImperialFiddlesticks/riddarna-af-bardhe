import { useLayoutEffect, useRef, useState } from "react";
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
  /**
   * Show at most this many rows of thumbnails, with a "Visa fler" button for
   * the rest. The number of columns is read from the grid itself, so it
   * follows the breakpoints (e.g. 3 rows = 9 photos on desktop, 3 on phones).
   */
  maxRows?: number;
};

/**
 * Grid of thumbnails. Clicking one opens a larger version in a modal
 * (fitted to the screen, never full size), with previous/next and a caption.
 */
export function PhotoGallery({
  photos,
  gridClassName,
  thumbClassName,
  maxRows,
}: PhotoGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [columns, setColumns] = useState(3);
  const gridRef = useRef<HTMLDivElement>(null);

  // Count the grid's columns, and again whenever its width changes
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!maxRows || !grid) return;
    const update = () =>
      setColumns(
        getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean)
          .length || 1,
      );
    update();
    const observer = new ResizeObserver(update);
    observer.observe(grid);
    return () => observer.disconnect();
  }, [maxRows]);

  const limit = maxRows ? maxRows * columns : photos.length;
  const hasMore = photos.length > limit;
  // The lightbox still steps through every photo, shown or not
  const shown = expanded || !hasMore ? photos : photos.slice(0, limit);
  const current = openIndex === null ? null : photos[openIndex];
  const many = photos.length > 1;

  const step = (delta: number) =>
    setOpenIndex((i) =>
      i === null ? i : (i + delta + photos.length) % photos.length,
    );

  return (
    <>
      <div ref={gridRef} className={gridClassName}>
        {shown.map((photo, i) => (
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
      {hasMore && (
        <div className="gallery-more">
          <button
            type="button"
            className="btn-cta btn-cta-dark btn-cta-compact"
            aria-expanded={expanded}
            onClick={() => {
              if (expanded) {
                // Back to the top of the gallery (clear of the sticky menu
                // bar), so the page doesn't jump to whatever follows it
                const grid = gridRef.current;
                if (grid)
                  window.scrollTo({
                    top: grid.getBoundingClientRect().top + window.scrollY - 140,
                  });
              }
              setExpanded((v) => !v);
            }}
          >
            {expanded ? "Visa färre" : "Visa fler"}
          </button>
        </div>
      )}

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
