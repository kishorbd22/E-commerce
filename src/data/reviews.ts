export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  reviewText: string;
  reviewDate: string;
  verifiedPurchase: boolean;
}

export const reviews: Review[] = [
  // Product p1 - iPhone 15 Pro Max
  {
    id: 'r1',
    productId: 'p1',
    userName: 'Rajesh Kumar',
    rating: 5,
    reviewText: 'Absolutely stunning phone! The titanium build feels premium and the camera is phenomenal. Battery life easily lasts a full day.',
    reviewDate: '2024-12-15',
    verifiedPurchase: true,
  },
  {
    id: 'r2',
    productId: 'p1',
    userName: 'Priya Sharma',
    rating: 4,
    reviewText: 'Great upgrade from my previous iPhone. Love the new action button and USB-C. Only wish it was lighter.',
    reviewDate: '2024-12-10',
    verifiedPurchase: true,
  },
  {
    id: 'r3',
    productId: 'p1',
    userName: 'Arjun Mehta',
    rating: 5,
    reviewText: 'Best iPhone ever made. The A17 Pro chip is a beast for gaming and video editing.',
    reviewDate: '2024-11-28',
    verifiedPurchase: true,
  },
  {
    id: 'r4',
    productId: 'p1',
    userName: 'Sneha Patel',
    rating: 4,
    reviewText: 'Excellent phone overall. The display is gorgeous and performance is top-notch. A bit pricey though.',
    reviewDate: '2024-11-20',
    verifiedPurchase: false,
  },
  {
    id: 'r5',
    productId: 'p1',
    userName: 'Vikram Singh',
    rating: 5,
    reviewText: 'Worth every penny! The 5x optical zoom is incredible. Best smartphone camera I have ever used.',
    reviewDate: '2024-11-05',
    verifiedPurchase: true,
  },

  // Product p2 - Samsung Galaxy S24 Ultra
  {
    id: 'r6',
    productId: 'p2',
    userName: 'Ananya Reddy',
    rating: 5,
    reviewText: 'The S-Pen integration is perfect for my note-taking. Display is the best in class!',
    reviewDate: '2024-12-12',
    verifiedPurchase: true,
  },
  {
    id: 'r7',
    productId: 'p2',
    userName: 'Karthik Iyer',
    rating: 4,
    reviewText: 'AI features are cool but still gimmicky. Otherwise a fantastic flagship device.',
    reviewDate: '2024-12-01',
    verifiedPurchase: true,
  },
  {
    id: 'r8',
    productId: 'p2',
    userName: 'Deepika Nair',
    rating: 5,
    reviewText: 'Camera versatility is unmatched. From macro to 100x space zoom, it does it all.',
    reviewDate: '2024-11-18',
    verifiedPurchase: true,
  },
  {
    id: 'r9',
    productId: 'p2',
    userName: 'Rahul Verma',
    rating: 3,
    reviewText: 'Good phone but the software has too many Samsung apps that cannot be removed.',
    reviewDate: '2024-11-02',
    verifiedPurchase: false,
  },

  // Product p3 - OnePlus 12
  {
    id: 'r10',
    productId: 'p3',
    userName: 'Aditya Joshi',
    rating: 5,
    reviewText: 'Incredible value for money! 100W charging is a game changer - full charge in 20 minutes.',
    reviewDate: '2024-12-08',
    verifiedPurchase: true,
  },
  {
    id: 'r11',
    productId: 'p3',
    userName: 'Meera Menon',
    rating: 4,
    reviewText: 'Love the Hasselblad camera tuning. Colors are natural and low-light shots are impressive.',
    reviewDate: '2024-11-25',
    verifiedPurchase: true,
  },
  {
    id: 'r12',
    productId: 'p3',
    userName: 'Siddharth Rao',
    rating: 4,
    reviewText: 'Smooth 120Hz display and great gaming performance. OxygenOS is clean and fast.',
    reviewDate: '2024-11-10',
    verifiedPurchase: true,
  },

  // Product p5 - MacBook Pro 16"
  {
    id: 'r13',
    productId: 'p5',
    userName: 'Neha Gupta',
    rating: 5,
    reviewText: 'A creative powerhouse! Rendering 4K videos is a breeze with the M3 Pro chip worth every rupee.',
    reviewDate: '2024-12-14',
    verifiedPurchase: true,
  },
  {
    id: 'r14',
    productId: 'p5',
    userName: 'Rohan Kapoor',
    rating: 5,
    reviewText: 'Best laptop for developers. Battery life is insane - I get 18+ hours easily on a full charge.',
    reviewDate: '2024-12-05',
    verifiedPurchase: true,
  },
  {
    id: 'r15',
    productId: 'p5',
    userName: 'Isha Malhotra',
    rating: 4,
    reviewText: 'Amazing machine but it runs hot under sustained load. Otherwise perfect for creative work.',
    reviewDate: '2024-11-22',
    verifiedPurchase: true,
  },

  // Product p9 - Sony WH-1000XM5
  {
    id: 'r16',
    productId: 'p9',
    userName: 'Varun Shah',
    rating: 5,
    reviewText: 'Best noise cancellation in the world! Perfect for flights and noisy offices.',
    reviewDate: '2024-12-11',
    verifiedPurchase: true,
  },
  {
    id: 'r17',
    productId: 'p9',
    userName: 'Tanvi Desai',
    rating: 4,
    reviewText: 'Sound quality is excellent and ANC is top-notch. Wish the carrying case was more compact.',
    reviewDate: '2024-11-30',
    verifiedPurchase: true,
  },
  {
    id: 'r18',
    productId: 'p9',
    userName: 'Amit Bansal',
    rating: 5,
    reviewText: '30-hour battery life is no joke. I charge it once a week with daily use. Highly recommended!',
    reviewDate: '2024-11-15',
    verifiedPurchase: false,
  },

  // Product p13 - Apple Watch Series 9
  {
    id: 'r19',
    productId: 'p13',
    userName: 'Pooja Thakur',
    rating: 5,
    reviewText: 'Double tap feature is magical! Health tracking is incredibly accurate.',
    reviewDate: '2024-12-13',
    verifiedPurchase: true,
  },
  {
    id: 'r20',
    productId: 'p13',
    userName: 'Nikhil Arora',
    rating: 4,
    reviewText: 'Great smartwatch but battery life is still just 18 hours. Would love 2-day battery.',
    reviewDate: '2024-11-29',
    verifiedPurchase: true,
  },
  {
    id: 'r21',
    productId: 'p13',
    userName: 'Riya Singhania',
    rating: 5,
    reviewText: 'OLED display is beautiful and fitness tracking motivates me daily. Worth the investment.',
    reviewDate: '2024-11-12',
    verifiedPurchase: true,
  },

  // Product p17 - Logitech MX Master 3S
  {
    id: 'r22',
    productId: 'p17',
    userName: 'Gaurav Tripathi',
    rating: 5,
    reviewText: 'The best productivity mouse ever made. Silent clicks are perfect for office use.',
    reviewDate: '2024-12-09',
    verifiedPurchase: true,
  },
  {
    id: 'r23',
    productId: 'p17',
    userName: 'Shruti Kulkarni',
    rating: 4,
    reviewText: 'Ergonomics are superb but the price is steep. Build quality justifies the cost though.',
    reviewDate: '2024-11-27',
    verifiedPurchase: true,
  },
  {
    id: 'r24',
    productId: 'p17',
    userName: 'Manish Rao',
    rating: 5,
    reviewText: '8K DPI tracking is incredibly precise. Mag smoothly scrolls through long documents.',
    reviewDate: '2024-11-08',
    verifiedPurchase: false,
  },
];

export const getReviewsByProductId = (productId: string): Review[] =>
  reviews.filter((r) => r.productId === productId);

export const getAverageRating = (productId: string): number => {
  const productReviews = getReviewsByProductId(productId);
  if (productReviews.length === 0) return 0;
  const sum = productReviews.reduce((acc, r) => acc + r.rating, 0);
  return parseFloat((sum / productReviews.length).toFixed(1));
};

export const getReviewCount = (productId: string): number =>
  getReviewsByProductId(productId).length;

export const getRatingDistribution = (productId: string): Record<number, number> => {
  const productReviews = getReviewsByProductId(productId);
  const distribution: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  productReviews.forEach((r) => {
    if (r.rating >= 1 && r.rating <= 5) {
      distribution[r.rating] += 1;
    }
  });
  return distribution;
};

export const sortReviews = (reviews: Review[], sortBy: string): Review[] => {
  const sorted = [...reviews];
  switch (sortBy) {
    case 'recent':
      return sorted.sort((a, b) => new Date(b.reviewDate).getTime() - new Date(a.reviewDate).getTime());
    case 'highest':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'lowest':
      return sorted.sort((a, b) => a.rating - b.rating);
    default:
      return sorted;
  }
};

export const filterReviews = (reviews: Review[], filterBy: string): Review[] => {
  if (filterBy === 'all') return reviews;
  return reviews.filter((r) => r.rating === Number(filterBy));
};