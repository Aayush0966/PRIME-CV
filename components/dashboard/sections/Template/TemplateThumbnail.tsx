'use client';

import React, { useEffect, useRef, useState } from 'react';
import cvTemplates from '@/components/CV/CV';
import { useCvData } from '@/context/CvDataContext';

/** A4 width (210mm) in CSS pixels at 96dpi — matches the templates' w-[210mm]. */
const A4_WIDTH_PX = 793.7;

interface TemplateThumbnailProps {
  /** Template id (matches components/CV/CV.ts indexing). */
  id: number;
}

/**
 * Renders an actual CV template scaled down to fit its container width, instead
 * of a static screenshot. The container height tracks the template's real
 * (scaled) height, so a short CV produces a short preview and a long CV a tall
 * one — no forced page ratio and no empty whitespace.
 */
const TemplateThumbnail = ({ id }: TemplateThumbnailProps) => {
  const Template = cvTemplates[id];
  const { cvData } = useCvData();

  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.25);
  const [innerHeight, setInnerHeight] = useState(0);

  // Scale to fit the container width.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => setScale(el.clientWidth / A4_WIDTH_PX);
    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Track the rendered template height so the container reserves exact space.
  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    const update = () => setInnerHeight(el.offsetHeight);
    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [cvData]);

  if (!Template) {
    return (
      <div className="flex aspect-[210/297] w-full items-center justify-center bg-gray-100 text-sm text-gray-400">
        No preview
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden bg-white"
      style={{ height: innerHeight * scale || undefined }}
    >
      <div
        ref={innerRef}
        className="absolute left-0 top-0 origin-top-left pointer-events-none"
        style={{ width: `${A4_WIDTH_PX}px`, transform: `scale(${scale})` }}
      >
        <Template cvData={cvData} />
      </div>
    </div>
  );
};

export default TemplateThumbnail;
