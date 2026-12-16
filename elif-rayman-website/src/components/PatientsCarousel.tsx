'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Autoplay, Keyboard, Navigation } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import type { PatientPhoto, patientsCopy } from '@/config/patients';
import 'swiper/css';
import 'swiper/css/a11y';

type Props = {
  photos: (Omit<PatientPhoto, 'alt'> & { alt: string })[];
  labels: typeof patientsCopy.en;
};

function loopPhotos(photos: Props['photos']) {
  if (!photos.length) return [];
  let repetitions = 1;
  // Repeat the complete sequence to fit both two- and three-slide groups without blanks.
  while ((photos.length * repetitions) % 6 !== 0 || photos.length * repetitions < 6) repetitions++;
  return Array.from({ length: repetitions }, () => photos).flat();
}

export function PatientsCarousel({ photos, labels }: Props) {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [focused, setFocused] = useState(false);
  const previous = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const slides = loopPhotos(photos);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!swiper || swiper.destroyed) return;
    if (paused || reducedMotion || focused) swiper.autoplay.stop();
    else swiper.autoplay.start();
  }, [swiper, paused, reducedMotion, focused]);

  return (
    <div onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
    }}>
      <Swiper
        modules={[Navigation, Autoplay, Keyboard, A11y]}
        onSwiper={setSwiper}
        onInit={(instance) => {
          if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) instance.autoplay.stop();
        }}
        onBeforeInit={(instance) => {
          const navigation = instance.params.navigation;
          if (navigation && typeof navigation !== 'boolean') {
            navigation.prevEl = previous.current;
            navigation.nextEl = next.current;
          }
        }}
        slidesPerView={1}
        slidesPerGroup={1}
        spaceBetween={16}
        loop
        loopAddBlankSlides={false}
        speed={reducedMotion ? 0 : 800}
        autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        keyboard={{ enabled: true, onlyInViewport: true }}
        navigation={{ prevEl: previous.current, nextEl: next.current }}
        a11y={{ prevSlideMessage: labels.previous, nextSlideMessage: labels.next, slideLabelMessage: labels.slide, containerMessage: labels.title }}
        grabCursor
        breakpoints={{
          768: { slidesPerView: 2, slidesPerGroup: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, slidesPerGroup: 3, spaceBetween: 24 },
        }}
      >
        {slides.map((photo, index) => (
          <SwiperSlide key={`${photo.id}-${index}`}>
            <div className={`patients__card${photo.placeholder ? ' patients__card--placeholder' : ''}`}>
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw" loading="lazy" draggable={false} />
              {photo.placeholder && <span className="patients__placeholder">{labels.placeholder} {index % photos.length + 1}</span>}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="patients__controls">
        <button ref={previous} type="button" className="patients__control" aria-label={labels.previous}><ArrowLeft size={18} aria-hidden="true" /></button>
        <button type="button" className="patients__control" disabled={reducedMotion} aria-label={paused || reducedMotion ? labels.resume : labels.pause} aria-pressed={paused || reducedMotion} onClick={() => setPaused((value) => !value)}>
          {paused || reducedMotion ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
        </button>
        <button ref={next} type="button" className="patients__control" aria-label={labels.next}><ArrowRight size={18} aria-hidden="true" /></button>
      </div>
    </div>
  );
}
