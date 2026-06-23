import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import type { Review } from '../data/reviews';
import StarRating from './StarRating';

interface ReviewCardProps {
  review: Review;
  index: number;
}

export default function ReviewCard({ review, index }: ReviewCardProps) {
  const formattedDate = new Date(review.reviewDate).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="rounded-2xl border border-border bg-white p-5 shadow-sm transition-all hover:shadow-md"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent/20 to-accent/10 text-sm font-bold text-accent">
            {review.userName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-text-primary">{review.userName}</p>
            <div className="mt-0.5 flex items-center gap-2">
              <StarRating rating={review.rating} />
              {review.verifiedPurchase && (
                <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-green-700">
                  <ShieldCheck className="h-3 w-3" />
                  Verified
                </span>
              )}
            </div>
          </div>
        </div>
        <span className="text-xs text-text-muted">{formattedDate}</span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-text-muted">{review.reviewText}</p>
    </motion.div>
  );
}