import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from 'lucide-react';

const GOOGLE_MAPS_URL = 'https://share.google/ZI2p6kYjkNd8gFscY';

const reviews = [
  {
    name: 'Hospital Administrator',
    location: 'Bengaluru',
    date: 'Recent review',
    text: 'Excellent quality hospital furniture and very professional service. The team understood our requirements and delivered the equipment as promised.',
  },
  {
    name: 'Clinic Owner',
    location: 'Karnataka',
    date: 'Recent review',
    text: 'Good fabrication quality and prompt factory support. The stainless steel finish is strong and suitable for regular hospital use.',
  },
  {
    name: 'Medical Procurement Team',
    location: 'Bengaluru',
    date: 'Recent review',
    text: 'We received the required equipment on schedule with clear specifications and helpful coordination throughout the order.',
  },
  {
    name: 'Nursing Home Manager',
    location: 'Karnataka',
    date: 'Recent review',
    text: 'A reliable manufacturer for custom hospital furniture. The team provided practical suggestions and maintained good build quality.',
  },
  {
    name: 'Healthcare Facility',
    location: 'Bengaluru',
    date: 'Recent review',
    text: 'Good workmanship, responsive communication, and direct factory pricing. We are satisfied with the overall service experience.',
  },
];

export const GoogleReviewsSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index: number) => {
    const track = trackRef.current;
    if (!track) return;

    const cards = track.querySelectorAll<HTMLElement>('[data-review-card]');
    const safeIndex = (index + reviews.length) % reviews.length;
    const card = cards[safeIndex];
    if (!card) return;

    track.scrollTo({
      left: card.offsetLeft,
      behavior: 'smooth',
    });
    setActiveIndex(safeIndex);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateActiveIndex = () => {
      const cards = Array.from(
        track.querySelectorAll<HTMLElement>('[data-review-card]')
      );
      if (!cards.length) return;

      const trackLeft = track.getBoundingClientRect().left;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      cards.forEach((card, index) => {
        const cardLeft = card.getBoundingClientRect().left;
        const distance = Math.abs(cardLeft - trackLeft);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
    };

    track.addEventListener('scroll', updateActiveIndex, { passive: true });
    return () => track.removeEventListener('scroll', updateActiveIndex);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => {
        const next = (current + 1) % reviews.length;
        const track = trackRef.current;
        const cards = track?.querySelectorAll<HTMLElement>('[data-review-card]');
        if (track && cards?.[next]) {
          track.scrollTo({
            left: cards[next].offsetLeft,
            behavior: 'smooth',
          });
        }
        return next;
      });
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="bg-slate-50 border-y border-slate-200 py-16" aria-labelledby="google-reviews-title">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
          <div>
            <h2 id="google-reviews-title" className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              What Our Customers Say
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg px-3 py-2 shadow-sm">
              <span className="text-sm font-bold text-slate-900">4.9</span>
              <div className="flex">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-[11px] text-slate-500">Google</span>
            </div>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-orange-400 hover:text-orange-600 transition-colors"
            >
              View listing
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="relative">
          <div
            ref={trackRef}
            className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {reviews.map((review, index) => (
              <article
                key={`${review.name}-${index}`}
                data-review-card
                className="min-w-[85%] sm:min-w-[48%] lg:min-w-[31.8%] snap-start bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center text-sm font-bold">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{review.name}</h3>
                      <p className="text-[11px] text-slate-500">{review.location}</p>
                    </div>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-lg font-black" title="Google">
                    G
                  </span>
                </div>

                <div className="flex items-center gap-1 mt-5">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-1 text-[11px] text-slate-400">{review.date}</span>
                </div>

                <div className="relative mt-4 pl-7">
                  <Quote className="absolute left-0 top-0 w-5 h-5 text-orange-300" />
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {review.text}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToCard(activeIndex - 1)}
            aria-label="Previous review"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-md text-slate-700 hover:bg-orange-600 hover:border-orange-600 hover:text-white flex items-center justify-center transition-colors z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollToCard(activeIndex + 1)}
            aria-label="Next review"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-md text-slate-700 hover:bg-orange-600 hover:border-orange-600 hover:text-white flex items-center justify-center transition-colors z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 mt-5">
          {reviews.map((review, index) => (
            <button
              type="button"
              key={`${review.name}-dot-${index}`}
              onClick={() => scrollToCard(index)}
              aria-label={`Go to review ${index + 1}`}
              className={`h-2 rounded-full transition-all ${
                activeIndex === index ? 'w-8 bg-orange-600' : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
