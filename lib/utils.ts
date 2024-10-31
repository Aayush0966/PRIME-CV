import { clsx, type ClassValue } from "clsx"
import { jsPDF } from "jspdf"
import { twMerge } from "tailwind-merge"
import html2canvas from 'html2canvas';


export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(input: string | number): string {
  const date = new Date(input)
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

export function absoluteUrl(path: string) {
  return `${process.env.NEXT_PUBLIC_APP_URL}${path}`
}

export const templates = [
  {
    id: 1,
    title: "Developer",
    imageUrl: "/cv/TemplatesImage1.png",
    category: "Developer",
  },
  {
    id: 2,
    title: "Modern",
    imageUrl: "/cv/TemplatesImage2.png",
    category: "Modern",
  },
  {
    id: 3,
    title: "Minimalist",
    imageUrl: "/cv/TemplatesImage3.png",
    category: "Universal",
  },
  {
    id: 4,
    title: "Creative",
    imageUrl: "/cv/TemplatesImage4.png",
    category: "Creative",
  }
];

export const handleDownload = async (cvRef: React.RefObject<HTMLDivElement>) => {
  if (cvRef.current) {
    const canvas = await html2canvas(cvRef.current, {
      scale: 2, // Higher quality output
      useCORS: true // If you have any external images
    });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    pdf.save('Your_CV.pdf');
  }
};
