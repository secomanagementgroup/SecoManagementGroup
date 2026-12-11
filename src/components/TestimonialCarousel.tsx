import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { testimonials, type Testimonial } from '@/data/testimonials';

const CARD_GAP = 16;
const AUTO_SCROLL_SPEED = 28;
const isDev = import.meta.env.DEV;

const visibleTestimonials = testimonials.filter((item) => isDev || !item.isSample);

function wrapOffset(el: HTMLDivElement) {
  const firstCardOfCopy = el.children[visibleTestimonials.length] as HTMLElement | undefined;
  return firstCardOfCopy ? firstCardOfCopy.offsetLeft : el.scrollWidth / 2;
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className="testimonial-card">
      {isDev && item.isSample && <span className="sample-badge">Sample content</span>}
      <div className="testimonial-stars" aria-label="Five star rating">
        {Array.from({ length: 5 }, (_, index) => (
          <Star key={index} size={15} fill="currentColor" strokeWidth={1} />
        ))}
      </div>
      <blockquote>“{item.quote}”</blockquote>
      <div className="testimonial-person">
        <span className="testimonial-avatar" aria-hidden="true">{item.initials}</span>
        <div>
          <strong>{item.name}</strong>
          <small>{item.business} · {item.industry}</small>
        </div>
      </div>
      <span className="testimonial-service">{item.service}</span>
    </article>
  );
}

export default function TestimonialCarousel() {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef<{ pointerId: number; startX: number; startScroll: number } | null>(null);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    let frame = 0;
    let last = performance.now();

    const step = (now: number) => {
      const el = viewportRef.current;
      if (el) {
        if (!reducedMotion && !paused && !dragState.current) {
          el.scrollLeft += (AUTO_SCROLL_SPEED * (now - last)) / 1000;
        }
        const wrapAt = wrapOffset(el);
        if (el.scrollLeft >= wrapAt) el.scrollLeft -= wrapAt;
        if (el.scrollLeft < 0) el.scrollLeft += wrapAt;
      }
      last = now;
      frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [paused, reducedMotion]);

  if (visibleTestimonials.length === 0) {
    return (
      <div className="testimonial-fallback">
        <p>
          Genuine, verified client experiences will be featured here as they are received and
          approved. In the meantime, the best way to hear what Seco can do for your business is a
          direct conversation.
        </p>
      </div>
    );
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const el = viewportRef.current;
    if (!el || dragState.current) return;
    const wrapAt = wrapOffset(el);
    if (el.scrollLeft < wrapAt) el.scrollLeft += wrapAt;
    dragState.current = { pointerId: event.pointerId, startX: event.clientX, startScroll: el.scrollLeft };
    el.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const el = viewportRef.current;
    const drag = dragState.current;
    if (!el || !drag || event.pointerId !== drag.pointerId) return;
    el.scrollLeft = drag.startScroll - (event.clientX - drag.startX);
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const el = viewportRef.current;
    const drag = dragState.current;
    if (!el || !drag || event.pointerId !== drag.pointerId) return;
    dragState.current = null;
    if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
  };

  const scrollByCard = (direction: number) => {
    const el = viewportRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('.testimonial-card');
    if (!firstCard) return;
    const wrapAt = wrapOffset(el);
    if (direction < 0 && el.scrollLeft < wrapAt) el.scrollLeft += wrapAt;
    el.scrollBy({ left: direction * (firstCard.offsetWidth + CARD_GAP), behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div
      className="testimonial-carousel"
      role="region"
      aria-label="Client testimonials carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="testimonial-viewport"
        ref={viewportRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {[...visibleTestimonials, ...visibleTestimonials].map((item, index) => (
          <TestimonialCard key={`${item.id}-${index}`} item={item} />
        ))}
      </div>
      <div className="testimonial-nav">
        <button onClick={() => scrollByCard(-1)} aria-label="Previous testimonials"><ChevronLeft size={17} /></button>
        <button onClick={() => scrollByCard(1)} aria-label="Next testimonials"><ChevronRight size={17} /></button>
      </div>
    </div>
  );
}
