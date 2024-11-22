import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Download, Check, Heart, Share2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface DownloadingSectionProps {
  isOpen: boolean;
  onClose: () => void;
}

const DownloadingSection = ({ isOpen, onClose }: DownloadingSectionProps) => {
  const [downloadState, setDownloadState] = useState('downloading'); // downloading, completed
  const [showReview, setShowReview] = useState(false);
  const [rating, setRating] = useState(0);
  const [isHovered, setIsHovered] = useState<number | null>(null);

  // Reset states when modal opens
  useEffect(() => {
    if (isOpen) {
      setDownloadState('downloading');
      setShowReview(false);
      setRating(0);
    }
  }, [isOpen]);

  // Simulate download process
  useEffect(() => {
    if (downloadState === 'downloading' && isOpen) {
      const timer = setTimeout(() => {
        setDownloadState('completed');
        setTimeout(() => setShowReview(true), 1000);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [downloadState, isOpen]);

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.3 }
    },
    exit: { 
      opacity: 0,
      transition: { duration: 0.3, delay: 0.2 }
    }
  };

  const modalVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { 
        type: "spring",
        duration: 0.5,
        bounce: 0.3
      }
    },
    exit: { 
      scale: 0.8, 
      opacity: 0,
      transition: { duration: 0.2 }
    }
  };

  const downloadCircleVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      transition: { 
        duration: 2,
        ease: "easeInOut"
      }
    }
  };

  const successVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { 
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        duration: 0.5,
        bounce: 0.5
      }
    }
  };

  const reviewCardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        duration: 0.6,
        bounce: 0.3
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="modal-overlay"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
        >
          <motion.div
            variants={modalVariants}
            className="relative bg-white rounded-xl shadow-2xl w-full max-w-md m-4"
          >
            {/* Close button */}
            <button 
              onClick={onClose}
              className="absolute right-4 top-4 text-gray-500 hover:text-gray-700"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-8">
              {/* Download Progress Section */}
              {downloadState === 'downloading' && (
                <div className="text-center py-8">
                  <motion.div className="w-24 h-24 mx-auto relative">
                    <svg className="w-full h-full" viewBox="0 0 50 50">
                      <motion.circle
                        cx="25"
                        cy="25"
                        r="20"
                        fill="none"
                        stroke="#3B82F6"
                        strokeWidth="4"
                        variants={downloadCircleVariants}
                        initial="hidden"
                        animate="visible"
                        className="stroke-blue-500"
                      />
                    </svg>
                    <Download className="w-8 h-8 text-blue-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                  </motion.div>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 text-gray-600"
                  >
                    Preparing your CV for download...
                  </motion.p>
                </div>
              )}

              {/* Success Section */}
              {downloadState === 'completed' && !showReview && (
                <motion.div 
                  variants={successVariants}
                  initial="hidden"
                  animate="visible"
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <Check className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Download Complete!
                  </h3>
                  <p className="text-gray-600">Your CV is ready to go</p>
                </motion.div>
              )}

              {/* Review Section */}
              {showReview && (
                <motion.div
                  variants={reviewCardVariants}
                  initial="hidden"
                  animate="visible"
                  className="py-4"
                >
                  <div className="text-center mb-6">
                    <Heart className="h-8 w-8 text-red-500 mx-auto mb-2" />
                    <h3 className="text-xl font-semibold text-gray-800">
                      How was your experience?
                    </h3>
                    <p className="text-gray-600 text-sm mt-2">
                      We'd love to hear your feedback!
                    </p>
                  </div>

                  <div className="flex justify-center space-x-2 mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <motion.button
                        key={star}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setRating(star)}
                        onHoverStart={() => setIsHovered(star)}
                        onHoverEnd={() => setIsHovered(null)}
                        className="focus:outline-none"
                      >
                        <Star
                          className={`h-8 w-8 ${
                            star <= (isHovered || rating) 
                              ? 'fill-yellow-400 text-yellow-400' 
                              : 'text-gray-300'
                          }`}
                        />
                      </motion.button>
                    ))}
                  </div>

                  {rating > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center space-y-4"
                    >
                      <p className="text-gray-600">
                        Thanks for your {rating}-star rating!
                      </p>
                      <div className="space-x-3">
                        <Button
                          onClick={() => {}} // Add share handler
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          <Share2 className="mr-2 h-4 w-4" />
                          Share with Friends
                        </Button>
                        <Button
                          onClick={onClose}
                          variant="outline"
                        >
                          Close
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DownloadingSection;