import html2pdf from 'html2pdf.js';

export const handleDownload = async (cvRef: React.RefObject<HTMLDivElement>) => {
  if (typeof window === 'undefined') return;
  if (cvRef.current) {
    const options = {
      filename: 'resume.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 4,
        logging: true,
        useCORS: true,
        allowTaint: false,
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

    html2pdf()
      .from(cvRef.current)
      .set(options)
      .save();
  }
}; 