import Image from 'next/image';
import Link from 'next/link';

const TemplateCard = ({
    src,
    index,
    imageCount
  }: {
    src: string;
    index: number;
    imageCount: number;
  }) => (
    <div className="group relative min-w-[280px] sm:min-w-[400px] h-[400px] sm:h-[650px] perspective">
      <div className="absolute inset-0 bg-white dark:bg-gray-800/90 rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl dark:shadow-black/30 overflow-hidden transition-all duration-500 ease-out transform active:scale-95 sm:group-hover:scale-105">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Template image */}
        <Image
          src={src}
          alt={`CV Template ${(index % imageCount) + 1}`}
          fill
          priority={index < 2}
          sizes="(max-width: 640px) 280px, (max-width: 768px) 300px, 400px"
          style={{ objectFit: 'cover' }}
          className="transition-transform duration-500 group-hover:scale-105"
        />
  
        {/* Content overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 sm:opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white text-center transform sm:translate-y-6 sm:group-hover:translate-y-0 transition-transform duration-500">
            <p className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">Template {(index % imageCount) + 1}</p>
            <p className="text-xs sm:text-sm text-gray-200 mb-4 sm:mb-6">Professional & ATS-Optimized</p>
            
            <Link href="/signup">
            <button className="group/btn relative px-6 sm:px-8 py-2 sm:py-3 rounded-full overflow-hidden transition-all duration-300 active:scale-95">
              <span className="absolute inset-0 bg-white/20 group-hover/btn:bg-white/30 backdrop-blur-sm transition-colors duration-300" />
              <span className="relative text-white text-sm sm:text-base">
                Use Template
              </span>
            </button>
            </Link>
          </div>
        </div>
  
        {/* Shine effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute top-0 -left-[100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent transform group-hover:translate-x-[400%] transition-transform duration-1000 ease-in-out" />
        </div>
      </div>
    </div>
  );

  export default TemplateCard;