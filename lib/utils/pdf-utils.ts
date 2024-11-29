'use client';

import type { RefObject } from 'react';

/**
 * Converts a React CV component reference to PDF
 * @param {RefObject<HTMLDivElement>} cvRef - Reference to the CV component
 * @param {string} fileName - Name for the output PDF file
 * @param {object} options - Custom options for PDF generation
 * @returns {Promise<void>}
 */
export const handleDownload = async (
  cvRef: RefObject<HTMLDivElement>, 
  fileName: string = 'cv.pdf', 
  options: object = {}
): Promise<void> => {
  if (!cvRef?.current) {
    throw new Error('Component reference is invalid or not mounted');
  }

  try {
    // Dynamically import html2pdf only on the client side
    const html2pdf = (await import('html2pdf.js')).default;

    // Default options for professional CV output
    const defaultOptions = {
      margin: [0, 0, 0, 0],
      filename: fileName,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 2,
        logging: false,
        useCORS: true
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait'
      },
      pagebreak: {
        mode: ['avoid-all', 'css', 'legacy'],
        before: '.page-break'
      }
    };

    // Merge default options with custom options
    const mergedOptions = {
      ...defaultOptions,
      ...options
    };

    // Clone the component to avoid modifying the original
    const element = cvRef.current.cloneNode(true);

    // Generate PDF
    const pdf = await html2pdf()
      .set(mergedOptions)
      .from(element)
      .save();

    return pdf;

  } catch (error) {
    console.error('Error generating PDF:', error);
    throw new Error('Failed to generate PDF. Please try again.');
  }
};