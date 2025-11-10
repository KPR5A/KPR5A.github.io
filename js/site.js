/* js/site.js
   Combined site scripts:
   - about typewriter (visual only)
   - header simulated typed prompt (visual only)
   © KPR5A – Ghost Mode Interface
*/

(function () {
  'use strict';

  /* -------------------------
     Utility: safe query helper
     ------------------------- */
  function q(sel, ctx) { return (ctx || document).querySelector(sel); }
  function qa(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  /* =========================
     ABOUT: typewriter effect
     Targets element with id="about-heading"
     ========================= */
  (function aboutTypewriter() {
    const el = q('#about-heading');
    if (!el) return;

    const lines = [
      "System identity reconstruction...",
      "Neural nets: monitoring. Adversary: simulated.",
      "Red & Purple operations — controlled, observable, repeatable."
    ];
    let lineIndex = 0, charIndex = 0, direction = 1;

    function tick() {
      const text = lines[lineIndex].slice(0, charIndex);
      el.textContent = text;
      if (direction === 1) {
        if (charIndex < lines[lineIndex].length) charIndex++;
        else { direction = -1; setTimeout(tick, 900); return; }
      } else {
        if (charIndex > 0) charIndex--;
        else { direction = 1; lineIndex = (lineIndex + 1) % lines.length; }
      }
      setTimeout(tick, direction === 1 ? 45 : 18);
    }
    setTimeout(tick, 300);
  })();

  /* =========================
     HEADER: small simulated typed prompt
     Targets element with id="sys-typed"
     ========================= */
  (function headerSimPrompt() {
    const el = q('#sys-typed');
    if (!el) return;

    const sequences = [
      "init system checks -- OK",
      "run abcd_simulation --verify",
      "deploy sim_module --stage:1",
      "analyze telemetry --collect"
    ];

    let seqIdx = 0, chIdx = 0, typing = true;

    function step() {
      const s = sequences[seqIdx];
      if (typing) {
        chIdx++;
        el.textContent = s.slice(0, chIdx);
        if (chIdx >= s.length) { typing = false; setTimeout(step, 1100); }
        else setTimeout(step, 30 + Math.random() * 40);
      } else {
        chIdx--;
        el.textContent = s.slice(0, chIdx);
        if (chIdx <= 0) { typing = true; seqIdx = (seqIdx + 1) % sequences.length; setTimeout(step, 450); }
        else setTimeout(step, 18 + Math.random() * 12);
      }
    }

    setTimeout(step, 600);
  })();

  /* =========================
     Optional: small enhancement
     If badges svg placeholders need replacement, we can normalize size
     This ensures .badge svg elements don't overflow
     ========================= */
  (function normalizeBadges() {
    const badges = qa('.badge svg');
    badges.forEach(svg => {
      // ensure viewBox exists; if not, don't modify (assume user-provided correct svg)
      if (!svg.getAttribute('viewBox')) {
        // try to set small defaults (non-destructive)
        svg.setAttribute('viewBox', '0 0 24 24');
      }
      svg.style.width = '18px';
      svg.style.height = '18px';
    });
  })();

})();
