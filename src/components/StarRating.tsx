import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
}

export default function StarRating({ rating }: StarRatingProps) {
  return (
    <div className="flex items-center gap-1 text-xs">
      <Star className="h-4 w-4 fill-star text-star" />
      <span className="font-semibold text-text-primary">{rating.toFixed(1)}</span>
    </div>
  );
}
