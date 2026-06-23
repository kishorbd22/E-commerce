import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import StarRating from './StarRating';
import type { Review } from '../data/reviews';

interface RatingSummaryProps {
  reviews: Review[];
  distribution: Record<number, number>;
}

export default function RatingSummary({ reviews, distribution }: RatingSummaryProps) {
  const avgRating =
    reviews.length > 0
      ? parseFloat(
          (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
        )
      : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid gap-8 rounded-2xl border border-border bg-white p-6 shadow-sm md:grid-cols-2"
    >
      <div className="flex flex-col items-center justify-center text-center">
        <p className="text-6xl font-bold text-text-primary">{avgRating}</p>
        <div className="mt-2">
          <StarRating rating={avgRating} />
        </div>
        <p className="mt-2 text-sm text-text-muted">Based on {reviews.length} review{reviews.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="space-y-2">
        {[5, 4, 3, 2, 1].map((star) => {
          const count = distribution[star] || 0;
          const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
          return (
            <div key={star} className="flex items-center gap-3">
              <span className="flex w-16 items-center justify-end gap-1 text-sm font-medium text-text-primary">
                {star} <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
              </span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-gray-100">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="h-full rounded-full bg-yellow-400"
                />
              </div>
              <span className="w-10 text-right text-xs text-text-muted">{count}</span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}