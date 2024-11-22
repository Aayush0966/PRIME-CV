import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Download, Check, Heart, Send, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUser } from '@/context/UserContext';
import { useTheme } from 'next-themes';

interface DownloadingSectionProps {
  isOpen: boolean;
  onClose: () => void;
}

const DownloadingSection = ({ isOpen, onClose }: DownloadingSectionProps) => {
  const [downloadState, setDownloadState] = useState('downloading');
  const [showReview, setShowReview] = useState(false);
  const [rating, setRating] = useState(0);
  const [isHovered, setIsHovered] = useState<number | null>(null);
  const [showCloseButton, setShowCloseButton] = useState(false);
  const [feedback, setFeedback] = useState('');
  const { user } = useUser();
  const { theme } = useTheme();

  const isDark = theme === 'dark';

  useEffect(() => {
    if (isOpen) {
      setDownloadState('downloading');
      setShowReview(false);
      setRating(0);
      setShowCloseButton(false);
      setFeedback('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (downloadState === 'downloading' && isOpen) {
      const timer = setTimeout(() => {
        setDownloadState('completed');
        setTimeout(() => {
          setShowReview(true);
          setShowCloseButton(true);
        }, 1000);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [downloadState, isOpen]);

  const handleSubmitFeedback = async () => {
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, feedback, userId: user?.id }),
      });

      if (!response.ok) throw new Error('Failed to submit feedback');
      setFeedback('');
      onClose();
    } catch (error) {
      console.error('Error submitting feedback:', error);
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.4 }
    },
    exit: { 
      opacity: 0,
      transition: { duration: 0.3 }
    }
  };

  const modalVariants = {
    hidden: { scale: 0.9, opacity: 0, y: 20 },
    visible: { 
      scale: 1, 
      opacity: 1,
      y: 0,
      transition: { 
        type: "spring",
        duration: 0.6,
        bounce: 0.25
      }
    },
    exit: { 
      scale: 0.95, 
      opacity: 0,
      y: 10,
      transition: { duration: 0.2 }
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
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget && showCloseButton) onClose();
          }}
        >
          <motion.div
            variants={modalVariants}
            className={`relative rounded-2xl shadow-2xl w-full max-w-md overflow-hidden ${
              isDark 
                ? 'bg-gray-900 border border-gray-800' 
                : 'bg-white'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Glass effect header */}
            <div className={`absolute inset-x-0 top-0 h-24 ${
              isDark
                ? 'bg-gradient-to-b from-blue-500/10 to-transparent'
                : 'bg-gradient-to-b from-blue-50/50 to-transparent'
            }`} />

            {/* Close button */}
            <AnimatePresence>
              {showCloseButton && (
                <motion.button 
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  onClick={onClose}
                  className={`absolute top-4 right-4 p-2 rounded-full ${
                    isDark
                      ? 'bg-gray-800 hover:bg-gray-700'
                      : 'bg-white hover:bg-gray-100'
                  } shadow-lg transition-colors`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X className={`h-5 w-5 ${isDark ? 'text-gray-300' : 'text-gray-600'}`} />
                </motion.button>
              )}
            </AnimatePresence>

            <div className="p-8 relative">
              {/* Download Progress */}
              {downloadState === 'downloading' && (
                <motion.div 
                  className="text-center py-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="w-32 h-32 mx-auto relative">
                    <motion.div
                      animate={{
                        rotate: 360,
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                      className="absolute inset-0"
                    >
                      <svg className="w-full h-full" viewBox="0 0 50 50">
                        <motion.circle
                          cx="25"
                          cy="25"
                          r="20"
                          fill="none"
                          strokeWidth="4"
                          stroke={isDark ? '#3B82F6' : '#2563EB'}
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "linear"
                          }}
                        />
                      </svg>
                    </motion.div>
                    <Download className={`w-10 h-10 ${
                      isDark ? 'text-blue-400' : 'text-blue-500'
                    } absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`} />
                  </div>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-6 text-lg ${
                      isDark ? 'text-gray-300' : 'text-gray-600'
                    }`}
                  >
                    Preparing your CV...
                  </motion.p>
                </motion.div>
              )}

              {/* Success Section */}
              {downloadState === 'completed' && !showReview && (
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", bounce: 0.35 }}
                  className="text-center py-8"
                >
                  <motion.div
                    className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6 ${
                      isDark ? 'bg-green-500/20' : 'bg-green-100'
                    }`}
                    whileHover={{ scale: 1.1 }}
                  >
                    <Check className={`w-10 h-10 ${
                      isDark ? 'text-green-400' : 'text-green-500'
                    }`} />
                  </motion.div>
                  <motion.div layout>
                    <h3 className={`text-2xl font-semibold mb-3 ${
                      isDark ? 'text-white' : 'text-gray-800'
                    }`}>
                      Download Complete!
                    </h3>
                    <p className={`${
                      isDark ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      Your CV is ready to shine ✨
                    </p>
                  </motion.div>
                </motion.div>
              )}

              {/* Review Section */}
              {showReview && (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ type: "spring", bounce: 0.3 }}
                  className="py-4"
                >
                  <div className="text-center mb-8">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", bounce: 0.5 }}
                    >
                      <Sparkles className={`h-10 w-10 ${
                        isDark ? 'text-yellow-400' : 'text-yellow-500'
                      } mx-auto mb-4`} />
                    </motion.div>
                    <h3 className={`text-2xl font-semibold ${
                      isDark ? 'text-white' : 'text-gray-800'
                    }`}>
                      How was your experience?
                    </h3>
                    <p className={`text-sm mt-3 ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      Your feedback helps us create better tools for you
                    </p>
                  </div>

                  <div className="flex justify-center space-x-3 mb-8">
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
                          className={`h-10 w-10 transition-colors ${
                            star <= (isHovered || rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : isDark ? 'text-gray-600' : 'text-gray-300'
                          }`}
                        />
                      </motion.button>
                    ))}
                  </div>

                  {rating > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Share your thoughts with us..."
                        className={`w-full p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
                          isDark 
                            ? 'bg-gray-800 text-white placeholder-gray-400 border-gray-700'
                            : 'bg-gray-50 text-gray-800 placeholder-gray-500 border-gray-200'
                        } border`}
                        rows={4}
                      />
                      <Button
                        onClick={handleSubmitFeedback}
                        className={`w-full py-6 text-white ${
                          isDark
                            ? 'bg-blue-500 hover:bg-blue-600'
                            : 'bg-blue-600 hover:bg-blue-700'
                        }`}
                      >
                        <Send className="mr-2 h-5 w-5" />
                        Submit Feedback
                      </Button>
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