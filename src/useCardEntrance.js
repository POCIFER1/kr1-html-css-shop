import { useEffect } from 'react';

const cards = [
  '.product-card', '.categories > a', '.about-reviews__item', '.product-detail',
  '.shop-cart__row', '.shop-panel', '.empty-state', '.location', '.faq__intro', '.drill-demo',
].join(', ');

export default function useCardEntrance(mainRef) {
  useEffect(() => {
    const main = mainRef.current;
    if (!main || !window.IntersectionObserver || !Element.prototype.animate) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const shown = new WeakSet();
    const playing = new Map();
    const viewport = new IntersectionObserver((entries) => {
      let delay = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !main.contains(target)) continue;
        viewport.unobserve(target);
        shown.add(target);
        if (reduceMotion.matches || target.contains(document.activeElement)) continue;

        const animation = target.animate(
          [{ opacity: .35, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }],
          { duration: 360, delay, easing: 'cubic-bezier(.2,.7,.25,1)', fill: 'backwards' },
        );
        playing.set(target, animation);
        const forget = () => playing.delete(target);
        animation.finished.then(forget, forget);
        delay = Math.min(delay + 40, 120);
      }
    }, { threshold: .12 });

    function visitCards(node, visit) {
      if (!(node instanceof Element)) return;
      if (node.matches(cards)) visit(node);
      node.querySelectorAll(cards).forEach(visit);
    }

    function watch(card) {
      if (!shown.has(card)) viewport.observe(card);
    }

    const changes = new MutationObserver((records) => {
      for (const { removedNodes } of records) {
        removedNodes.forEach((node) => visitCards(node, (card) => {
          viewport.unobserve(card);
          playing.get(card)?.cancel();
        }));
      }
      for (const { addedNodes } of records) {
        addedNodes.forEach((node) => visitCards(node, watch));
      }
    });

    function cancelAnimations() {
      playing.forEach((animation) => animation.cancel());
    }

    function showFocusedCard(event) {
      playing.get(event.target.closest(cards))?.cancel();
    }

    visitCards(main, watch);
    changes.observe(main, { childList: true, subtree: true });
    main.addEventListener('focusin', showFocusedCard);
    reduceMotion.addEventListener('change', cancelAnimations);
    return () => {
      viewport.disconnect();
      changes.disconnect();
      cancelAnimations();
      main.removeEventListener('focusin', showFocusedCard);
      reduceMotion.removeEventListener('change', cancelAnimations);
    };
  }, [mainRef]);
}
