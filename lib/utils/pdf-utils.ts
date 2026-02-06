'use client';

import type { RefObject } from 'react';

/**
 * Converts a React CV component reference to PDF using high-fidelity snapshotting
 * @param {RefObject<HTMLDivElement>} cvRef - Reference to the CV component
 * @param {string} fileName - Name for the output PDF file
 * @returns {Promise<void>}
 */
export const handleDownload = async (
  cvRef: RefObject<HTMLDivElement>,
  fileName: string = 'cv.pdf'
): Promise<void> => {
  if (!cvRef?.current) {
    throw new Error('Component reference is invalid or not mounted');
  }

  try {
    // Dynamically import libraries
    const html2canvas = (await import('html2canvas')).default;
    const { jsPDF } = await import('jspdf');

    const element = cvRef.current;

    // Clone the element and render it in an offscreen container
    // This ensures we capture the full content without scroll clipping
    const clone = element.cloneNode(true) as HTMLElement;

    // Create an offscreen container
    const container = document.createElement('div');
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.top = '0';
    container.style.width = 'auto';
    container.style.height = 'auto';
    container.style.overflow = 'visible';
    container.style.background = '#ffffff';

    // Reset any overflow on the clone
    clone.style.overflow = 'visible';
    clone.style.height = 'auto';
    clone.style.maxHeight = 'none';
    clone.style.width = '210mm'; // A4 width
    clone.style.transform = 'none';

    container.appendChild(clone);
    document.body.appendChild(container);

    // Wait for the clone to be rendered
    await new Promise(resolve => setTimeout(resolve, 100));

    // Get actual dimensions after layout
    const actualWidth = clone.offsetWidth;
    const actualHeight = clone.offsetHeight;

    // Capture the cloned element
    const canvas = await html2canvas(clone, {
      scale: 2, // 2x scale for quality
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: actualWidth,
      height: actualHeight,
      windowWidth: actualWidth,
      windowHeight: actualHeight,
    });

    // Clean up the offscreen container
    document.body.removeChild(container);

    const imgData = canvas.toDataURL('image/jpeg', 0.95);

    // Calculate PDF dimensions (A4)
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    // Use getImageProperties to maintain exact aspect ratio
    const imgProps = pdf.getImageProperties(imgData);
    const pdfImgHeight = (imgProps.height * pdfWidth) / imgProps.width;

    // If the content is taller than one A4 page, handle multi-page
    if (pdfImgHeight > pdfHeight) {
      const pageCount = Math.ceil(pdfImgHeight / pdfHeight);
      for (let i = 0; i < pageCount; i++) {
        if (i > 0) pdf.addPage();
        const yOffset = -i * pdfHeight;
        pdf.addImage(imgData, 'JPEG', 0, yOffset, pdfWidth, pdfImgHeight);
      }
    } else {
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfImgHeight);
    }

    pdf.save(fileName);

  } catch (error) {
    console.error('Error generating PDF:', error);
    throw new Error('Failed to generate PDF. Please try again.');
  }
};