# Design System — BUATWEB (Buatweb.com)

Built directly from the visual language of `White and Blue Bold Creative Portofolio Presentation.pdf` for **BUATWEB (`Buatweb.com`)** by Misael Imanuel Soedjak.

## Color Tokens

| Token | Hex | Role |
|---|---|---|
| Ground | `#FFFFFF` | Primary crisp white page canvas |
| Cobalt Primary | `#004AAD` | Color-blocked bands, rounded architectural corner panels, display headlines, borders, pills, primary CTAs |
| Cobalt Deep | `#003580` | Interactive hover/active depth |
| Sky Accent | `#97C3FF` | Progress-bar tracks, corner block dot accents, secondary labels on cobalt |
| Sky Soft | `#D6E7FF` | Portrait frame backdrop gradient |
| Topographic Wave | `#EFF1F4` | Subtle corner contour watermarks |
| Body Ink | `#0D2448` | High-contrast body copy on white |
| Muted Ink | `#3A5683` | Secondary metadata and captions on white |

## Typography

- **Display (`--font-display`)**: `Anton` (`400`, uppercase, tight leading `0.90–0.92`) — matches PDF's `Anton-Regular`.
- **Signature Script (`--font-script`)**: `Sacramento` (`400`) — flowing monoline signature script for Hero name and Closing header.
- **Body & UI (`--font-sans`)**: `Figtree` (`400–800`) — clean geometric-humanist sans matching Canva Sans.

## Signature Graphic Motifs (`src/components/ui/BrandMotifs.tsx`)

- **TopographicWaves**: Subtle `#EFF1F4` concentric contour ribbons tucked into section corners.
- **SparkleCluster**: 4-point geometric cobalt/white star clusters (`trio` and `row` variants).
- **DotMatrix**: Geometric dot grids anchoring section corners.
- **LineStarRule**: Horizontal cobalt rule terminating in a 4-point star (`───✦`).
- **GlobeMark**: Wireframe globe paired with `BUATWEB` (`Buatweb.com`).
- **SwishUnderline**: Signature swoosh underline with trailing dot under `THANK YOU`.
