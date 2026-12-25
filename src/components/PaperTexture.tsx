/**
 * SVG filter that lays the section textures over images: the torn dividers,
 * which can't take the `.paper::before` layer that sections use.
 * Light areas (parchment) get the paper texture, dark areas (blue) get the
 * velvet texture, chosen by brightness. Keep the strengths (alpha in the
 * two feColorMatrix rows) in step with `.paper::before` and
 * `.paper.velvet::before` in src/index.css so dividers match the sections.
 */
export function PaperTexture() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <filter
        id="paper-texture"
        x="0"
        y="0"
        width="100%"
        height="100%"
        colorInterpolationFilters="sRGB"
      >
        {/* Mask: 1 where the image is light (parchment), 0 where dark (blue) */}
        <feColorMatrix
          in="SourceGraphic"
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.2126 0.7152 0.0722 0 0"
          result="luma"
        />
        <feComponentTransfer in="luma" result="lightMask">
          <feFuncA type="linear" slope="10" intercept="-3.5" />
        </feComponentTransfer>

        <feImage
          href="/textures/paper.jpg"
          x="0"
          y="0"
          width="1300"
          height="1300"
          preserveAspectRatio="none"
          result="paperTile"
        />
        <feTile in="paperTile" result="paperTiled" />
        <feColorMatrix
          in="paperTiled"
          values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0 0.75"
          result="paper"
        />
        <feComposite in="paper" in2="lightMask" operator="in" result="paperPart" />

        <feImage
          href="/textures/velvet.jpg"
          x="0"
          y="0"
          width="600"
          height="600"
          preserveAspectRatio="none"
          result="velvetTile"
        />
        <feTile in="velvetTile" result="velvetTiled" />
        <feColorMatrix
          in="velvetTiled"
          values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0 0.2"
          result="velvet"
        />
        <feComposite in="velvet" in2="lightMask" operator="out" result="velvetPart" />

        <feMerge result="texture">
          <feMergeNode in="paperPart" />
          <feMergeNode in="velvetPart" />
        </feMerge>
        <feBlend in="texture" in2="SourceGraphic" mode="soft-light" result="textured" />
        <feComposite in="textured" in2="SourceAlpha" operator="in" />
      </filter>
    </svg>
  );
}
