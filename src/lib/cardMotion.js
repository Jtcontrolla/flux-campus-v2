import { gsap } from "@/lib/gsap";

/*
 * Card motion shared by every card grid on the site.
 *
 * Entrance (scroll-driven, reversible):
 *   - cards in the left column swipe in from the left with a slight tilt,
 *   - cards in the right column swipe in from the right,
 *   - middle cards rise from below,
 *   - single-column layouts alternate left / right.
 *   Cards slide back out when they leave the top of the screen and return
 *   when the visitor scrolls back.
 * Hover (fine pointers only): the card lifts and scales up a touch, then
 *   springs back on leave.
 *
 * Entrance uses xPercent / yPercent / rotation / autoAlpha; hover uses y and
 * scale, so the two never fight over the same property. TiltCard (rotationX/Y)
 * composes with both.
 *
 * Call inside a gsap.matchMedia(MOTION_OK) context; returns a cleanup function
 * for the hover listeners (tweens are reverted by the context).
 */
export function cardMotion(cards, { start = "top 92%", hover = true } = {}) {
  const list = Array.from(cards || []).filter(Boolean);
  if (!list.length) return () => {};

  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const offs = [];

  list.forEach((card, i) => {
    const parent = card.parentElement;
    const pr = parent.getBoundingClientRect();
    const r = card.getBoundingClientRect();
    const cols = Math.max(1, Math.round(pr.width / Math.max(r.width, 1)));
    const rel = pr.width ? (r.left + r.width / 2 - pr.left) / pr.width : 0.5;

    let from;
    if (cols === 1) {
      from = i % 2 ? { xPercent: 22, rotation: 4 } : { xPercent: -22, rotation: -4 };
    } else if (rel < 0.4) {
      from = { xPercent: -38, rotation: -7 };
    } else if (rel > 0.6) {
      from = { xPercent: 38, rotation: 7 };
    } else {
      from = { yPercent: 38, rotation: 0 };
    }
    const column = cols === 1 ? 0 : Math.min(cols - 1, Math.floor(rel * cols));

    gsap.fromTo(
      card,
      { ...from, autoAlpha: 0, transformOrigin: "50% 100%" },
      {
        xPercent: 0,
        yPercent: 0,
        rotation: 0,
        autoAlpha: 1,
        duration: 1.05,
        ease: "expo.out",
        delay: column * 0.09,
        // Trigger on the grid, offset by the card's layout position:
        // offsetTop ignores transforms, so the starting offset (e.g. yPercent)
        // doesn't delay the trigger.
        scrollTrigger: {
          trigger: parent,
          start: () => `top+=${top(card, parent)} ${start.split(" ")[1] || "92%"}`,
          end: () => `top+=${top(card, parent) + card.offsetHeight} 4%`,
          toggleActions: "play reverse play reverse"
        }
      }
    );

    if (hover && fine) {
      const enter = () => gsap.to(card, { y: -10, scale: 1.02, duration: 0.5, ease: "power3.out", overwrite: "auto" });
      const leave = () => gsap.to(card, { y: 0, scale: 1, duration: 0.8, ease: "elastic.out(1, 0.5)", overwrite: "auto" });
      card.addEventListener("pointerenter", enter);
      card.addEventListener("pointerleave", leave);
      offs.push(() => {
        card.removeEventListener("pointerenter", enter);
        card.removeEventListener("pointerleave", leave);
      });
    }
  });

  return () => offs.forEach((off) => off());
}

// Card's distance from the top of its grid, from layout (ignores transforms).
function top(card, parent) {
  return card.offsetParent === parent ? card.offsetTop : card.offsetTop - parent.offsetTop;
}
