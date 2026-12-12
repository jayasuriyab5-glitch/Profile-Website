## Handoff Spec: 3D motion portfolio layer

### Overview
Adds depth and motion to the existing static portfolio without changing content or build (no dependencies). Header brand `JAYA.` → `JS.` on all pages.

### Design Tokens Used
| Token | Value | Usage |
|---|---|---|
| `--accent` | #ff8bda | cube edges, ring, title accent |
| `--lilac` | #c6a6ff | dashed ring |
| `--surface` | #1a1324 | cards, panels |
| `--mono` | ui-monospace stack | cube face labels |

### Components
| Component | Notes |
|---|---|
| `.cube-wrap > .cube > i ×6` | CSS 3D cube in portrait corner: 76px (60px ≤680px); faces HTML, CSS, JS, REACT, UI, EDIT; `aria-hidden` |
| `.hero::before / ::after` | Decorative rings (solid pink, dashed lilac); `::after` hidden ≤680px |
| `.hero h1` | Stacked 1–4px text-shadows give an extruded look |
| `.tilt` | Added by JS to `.portrait`, `.project-card`, `.surface` |

### States and Interactions
| Element | State | Behavior |
|---|---|---|
| Tilt elements | Pointer move | Rotate up to ±5° on X/Y toward the pointer, 180ms ease-out |
| Tilt elements | Pointer leave | Return to flat; border turns accent on hover |
| Header | Scroll | Sticky with 10px backdrop blur |

### Responsive Behavior
| Breakpoint | Changes |
|---|---|
| >680px | Full scene: cube, both rings, tilt on fine-pointer devices |
| ≤680px | Smaller cube, one ring (70vw), second ring hidden |
| Touch devices | No tilt (requires `hover:hover` + fine pointer) |

### Animation / Motion
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Hero title | Page load | Rises from rotateX(-55°) | 1000ms | cubic-bezier(.2,.8,.2,1) |
| Cube | Loop | rotateY 360° | 14s | linear |
| Solid ring | Loop | rotateY flip | 16s | linear |
| Dashed ring | Loop | rotateX flip | 22s | linear |

### Edge Cases
- `prefers-reduced-motion: reduce`: no `.motion` class, so no animation or tilt; cube and rings render static.
- No JS: static scene, everything readable.
- `html,body{overflow-x:clip}` stops rings causing horizontal scroll.

### Accessibility Notes
- Cube and rings are decorative (`aria-hidden`, `pointer-events:none`); focus order unchanged.
- Existing focus outlines and skip link untouched.
