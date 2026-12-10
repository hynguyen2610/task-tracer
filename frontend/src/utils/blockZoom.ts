// No page zoom on phones (docs/SPEC.md 14.2). iOS Safari ignores
// user-scalable=no in the viewport, so its own pinch gesture events are
// cancelled here; the CSS in index.css stops double-tap zoom.
export function blockPageZoom(doc: EventTarget = document): void {
  for (const name of ["gesturestart", "gesturechange"]) {
    doc.addEventListener(name, (e) => e.preventDefault(), { passive: false });
  }
}
