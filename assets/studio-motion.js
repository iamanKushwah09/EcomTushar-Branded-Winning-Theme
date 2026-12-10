class StudioCover extends HTMLElement {
  connectedCallback() {
    if (!window.gsap || this.motion) return;
    this.motion = window.gsap.matchMedia();
    this.motion.add('(prefers-reduced-motion: no-preference)', () => {
      const copy = this.querySelector('.studio-cover__copy');
      const orbit = this.querySelector('.studio-cover__orbit');
      if (!copy || !orbit) return;
      gsap.from(copy.children, { y: 14, duration: 0.65, stagger: 0.07, ease: 'power2.out', clearProps: 'transform' });
      gsap.from(orbit, { rotation: -6, scale: 0.96, duration: 1.1, ease: 'power3.out', clearProps: 'transform' });
    });
  }

  disconnectedCallback() {
    this.motion?.revert();
    this.motion = null;
  }
}

if (!customElements.get('studio-cover')) customElements.define('studio-cover', StudioCover);
