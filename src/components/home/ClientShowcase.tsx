"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { CLIENT_LOGOS } from "@/data/clients";
import { Container } from "@/components/common/Container";

const AUTO_SCROLL_SPEED_PX_PER_SEC = 42;

export function ClientShowcase() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const halfWidthRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartOffsetRef = useRef(0);

  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const applyTransform = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
  }, []);

  const wrapOffset = useCallback((value: number): number => {
    const half = halfWidthRef.current;
    if (half <= 0) return 0;
    const mod = value % half;
    return mod < 0 ? mod + half : mod;
  }, []);

  const measureTrack = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const firstClone = track.children[CLIENT_LOGOS.length] as
      | HTMLElement
      | undefined;
    halfWidthRef.current = firstClone
      ? firstClone.offsetLeft
      : track.scrollWidth / 2;
    offsetRef.current = wrapOffset(offsetRef.current);
    applyTransform();
  }, [applyTransform, wrapOffset]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(media.matches);
    updatePreference();
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    measureTrack();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      measureTrack();
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [measureTrack]);

  const isPaused =
    isHovered || isFocused || isTouching || prefersReducedMotion;

  useEffect(() => {
    if (isPaused) {
      lastTimeRef.current = null;
      return;
    }

    let rafId = 0;

    const tick = (timestamp: number) => {
      if (halfWidthRef.current <= 0) {
        measureTrack();
      }
      if (lastTimeRef.current !== null) {
        const dt = Math.min((timestamp - lastTimeRef.current) / 1000, 0.1);
        offsetRef.current = wrapOffset(
          offsetRef.current + AUTO_SCROLL_SPEED_PX_PER_SEC * dt
        );
        applyTransform();
      }
      lastTimeRef.current = timestamp;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastTimeRef.current = null;
    };
  }, [applyTransform, isPaused, measureTrack, wrapOffset]);

  const stepBySlide = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstSlide = track.querySelector<HTMLElement>(".carousel-slide");
    const step = firstSlide ? firstSlide.offsetWidth + 16 : 220;
    offsetRef.current = wrapOffset(offsetRef.current + direction * step);
    applyTransform();
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) return;
    setIsTouching(true);
    touchStartXRef.current = event.touches[0].clientX;
    touchStartOffsetRef.current = offsetRef.current;
  };

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || event.touches.length !== 1) return;
    const deltaX = touchStartXRef.current - event.touches[0].clientX;
    offsetRef.current = wrapOffset(touchStartOffsetRef.current + deltaX);
    applyTransform();
  };

  const handleTouchEnd = () => {
    touchStartXRef.current = null;
    setIsTouching(false);
  };

  return (
    <section
      className="trusted-section"
      aria-roledescription="carousel"
      aria-label="Our Esteemed Clients"
    >
      <Container>
        <div className="trusted-top">
          <span className="eyebrow">Our Esteemed Clients</span>

          <div className="trusted-controls">
            <div className="carousel-nav" aria-label="Client Carousel Controls">
              <button
                type="button"
                className="carousel-btn"
                aria-label="Previous client logos"
                onClick={() => stepBySlide(-1)}
              >
                &larr;
              </button>
              <button
                type="button"
                className="carousel-btn"
                aria-label="Next client logos"
                onClick={() => stepBySlide(1)}
              >
                &rarr;
              </button>
            </div>
            <Link href="/work" className="trusted-note">
              View Full Client Roster &rarr;
            </Link>
          </div>
        </div>

        <div
          className="carousel-viewport"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") {
              setIsHovered(true);
            }
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") {
              setIsHovered(false);
            }
          }}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsFocused(false);
            }
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
        >
          <div className="carousel-track" ref={trackRef}>
            {CLIENT_LOGOS.map((client) => (
              <div className="carousel-slide" key={client.id}>
                <div className="carousel-tile">
                  <Image
                    src={client.logo}
                    alt={`${client.name} logo`}
                    width={client.width}
                    height={client.height}
                  />
                </div>
                <div className="logo-meta">
                  <strong>{client.name}</strong>
                  <span>{client.sector}</span>
                </div>
              </div>
            ))}

            {CLIENT_LOGOS.map((client) => (
              <div
                className="carousel-slide"
                key={`${client.id}-clone`}
                aria-hidden="true"
              >
                <div className="carousel-tile">
                  <Image
                    src={client.logo}
                    alt=""
                    width={client.width}
                    height={client.height}
                  />
                </div>
                <div className="logo-meta">
                  <strong>{client.name}</strong>
                  <span>{client.sector}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
