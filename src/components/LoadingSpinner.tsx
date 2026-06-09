import { motion } from 'framer-motion';

export default function LoadingSpinner({ fullPage = false }: { fullPage?: boolean }) {
  const containerVariants = {
    start: {
      transition: {
        staggerChildren: 0.1,
      },
    },
    end: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const dotVariants = {
    start: {
      y: '0%',
    },
    end: {
      y: '100%',
    },
  };

  const dotTransition = {
    duration: 0.5,
    repeat: Infinity,
    repeatType: 'reverse' as const,
    ease: 'easeInOut' as const,
  };

  const spinner = (
    <div className="flex flex-col items-center justify-center gap-6">
      <div className="relative h-16 w-16">
        {/* Main spinning ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-4 border-gray-100 border-t-accent shadow-sm"
        />
        {/* Inner reverse spinning ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-2 rounded-full border-2 border-transparent border-t-accent-orange opacity-60"
        />
      </div>
      
      <div className="flex flex-col items-center gap-2">
        <motion.div
          variants={containerVariants}
          initial="start"
          animate="end"
          className="flex gap-1"
        >
          {['L', 'o', 'a', 'd', 'i', 'n', 'g'].map((char, index) => (
            <motion.span
              key={index}
              variants={dotVariants}
              transition={dotTransition}
              className="font-heading text-lg font-bold text-accent"
            >
              {char}
            </motion.span>
          ))}
        </motion.div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-muted opacity-60">
          ElectroMart Deals
        </p>
      </div>
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-primary/90 backdrop-blur-xl">
        {spinner}
      </div>
    );
  }

  return <div className="flex h-96 w-full items-center justify-center">{spinner}</div>;
}
