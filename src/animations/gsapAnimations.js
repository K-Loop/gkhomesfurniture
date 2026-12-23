import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Registers smooth, non-intrusive GSAP ScrollTrigger animations
 * inside a scoped gsap.context() for clean React unmount cleanup.
 */
export function initHomepageScrollAnimations(containerRef) {
  if (!containerRef?.current) return () => {};

  const ctx = gsap.context(() => {
    // Hero image subtle reveal
    gsap.fromTo(
      '.gsap-hero-image',
      { opacity: 0.35, scale: 1.03 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.0,
        ease: 'power3.out',
        clearProps: 'transform',
      }
    );

    // Category cards stagger reveal
    gsap.from('.gsap-category-card', {
      y: 24,
      opacity: 0,
      duration: 0.65,
      stagger: 0.09,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.gsap-category-section',
        start: 'top 88%',
        once: true,
      },
    });

    // Why Choose Us card reveal
    gsap.from('.gsap-why-card', {
      x: 24,
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.gsap-category-section',
        start: 'top 88%',
        once: true,
      },
    });

    // Top Picks product cards stagger
    gsap.from('.gsap-product-card', {
      y: 26,
      opacity: 0,
      duration: 0.65,
      stagger: 0.09,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.gsap-top-picks',
        start: 'top 88%',
        once: true,
      },
    });

    // Promotional banner reveal
    gsap.from('.gsap-promo-banner', {
      x: 24,
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.gsap-top-picks',
        start: 'top 88%',
        once: true,
      },
    });

    // Generic section reveals (Benefits, About, Testimonials, Instagram, Footer)
    gsap.utils.toArray('.gsap-reveal-section').forEach((section) => {
      gsap.from(section, {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 88%',
          once: true,
        },
      });
    });

    // Instagram gallery tiles stagger
    gsap.from('.gsap-gallery-item', {
      y: 20,
      opacity: 0,
      duration: 0.55,
      stagger: 0.07,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.gsap-instagram-grid',
        start: 'top 88%',
        once: true,
      },
    });
  }, containerRef);

  return () => ctx.revert();
}
