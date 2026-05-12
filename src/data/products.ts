export type ProductBadge = 'Best Seller' | 'New Launch' | 'Limited' | 'Top Rated' | null;
export type ProductCategory = 'Mobiles' | 'Laptops' | 'Headphones' | 'Watches';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviewCount: number;
  stock: boolean;
  badge: ProductBadge;
  description: string;
  specs: {
    display: string;
    processor: string;
    battery: string;
    camera?: string;
    storage?: string;
  };
  image: string;
}

export const products: Product[] = [
  {
    id: 'p1',
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    category: 'Mobiles',
    price: 159900,
    originalPrice: 179900,
    discount: 11,
    rating: 4.9,
    reviewCount: 2450,
    stock: true,
    badge: 'Best Seller',
    description: 'The iPhone 15 Pro Max delivers top-tier performance with premium titanium build quality. It is built for pro-level photography and fast daily multitasking.',
    specs: { display: '6.7" Super Retina XDR', processor: 'A17 Pro', battery: '29 hours video', camera: '48MP Triple Camera', storage: '256GB' },
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
  },
  {
    id: 'p2', name: 'Samsung Galaxy S24', brand: 'Samsung', category: 'Mobiles', price: 84999, originalPrice: 94999, discount: 11, rating: 4.7, reviewCount: 1789, stock: true, badge: 'New Launch',
    description: 'Galaxy S24 offers an immersive AMOLED display and AI-powered camera experience. It balances flagship speed, battery life, and software reliability.',
    specs: { display: '6.2" Dynamic AMOLED', processor: 'Exynos 2400', battery: '4000mAh', camera: '50MP Triple Camera', storage: '256GB' },
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400',
  },
  {
    id: 'p3', name: 'OnePlus 12', brand: 'OnePlus', category: 'Mobiles', price: 64999, originalPrice: 74999, discount: 13, rating: 4.6, reviewCount: 1204, stock: true, badge: 'Top Rated',
    description: 'OnePlus 12 packs a smooth 120Hz display and blazing charging support for heavy users. It is tuned for gaming, productivity, and dependable performance.',
    specs: { display: '6.82" AMOLED 120Hz', processor: 'Snapdragon 8 Gen 3', battery: '5400mAh', camera: '50MP Hasselblad', storage: '256GB' },
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
  },
  {
    id: 'p4', name: 'Google Pixel 8', brand: 'Google', category: 'Mobiles', price: 71999, originalPrice: 81999, discount: 12, rating: 4.5, reviewCount: 998, stock: false, badge: null,
    description: 'Pixel 8 brings clean Android software and intelligent photography features. It is ideal for users who want simplicity and excellent camera output.',
    specs: { display: '6.2" OLED', processor: 'Google Tensor G3', battery: '4575mAh', camera: '50MP Dual Camera', storage: '128GB' },
    image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400',
  },
  {
    id: 'p5', name: 'MacBook Pro 16"', brand: 'Apple', category: 'Laptops', price: 239900, originalPrice: 259900, discount: 8, rating: 4.9, reviewCount: 890, stock: true, badge: 'Top Rated',
    description: 'MacBook Pro 16-inch is designed for creators with exceptional power and display quality. It handles rendering, coding, and editing workflows without effort.',
    specs: { display: '16.2" Liquid Retina XDR', processor: 'Apple M3 Pro', battery: '22 hours', storage: '512GB SSD' },
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
  },
  {
    id: 'p6', name: 'Dell XPS 15', brand: 'Dell', category: 'Laptops', price: 169999, originalPrice: 189999, discount: 11, rating: 4.6, reviewCount: 710, stock: true, badge: 'Best Seller',
    description: 'Dell XPS 15 combines premium design and strong internals in a compact frame. It offers a sharp display and smooth performance for pro users.',
    specs: { display: '15.6" InfinityEdge', processor: 'Intel Core i7 14th Gen', battery: '86Wh', storage: '1TB SSD' },
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400',
  },
  {
    id: 'p7', name: 'HP Spectre x360', brand: 'HP', category: 'Laptops', price: 139999, originalPrice: 154999, discount: 10, rating: 4.4, reviewCount: 534, stock: true, badge: 'Limited',
    description: 'HP Spectre x360 offers a sleek convertible design for work and entertainment. The OLED touch display and long battery make it travel-friendly.',
    specs: { display: '13.5" OLED Touch', processor: 'Intel Core Ultra 7', battery: '18 hours', storage: '512GB SSD' },
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400',
  },
  {
    id: 'p8', name: 'Lenovo ThinkPad X1', brand: 'Lenovo', category: 'Laptops', price: 149999, originalPrice: 164999, discount: 9, rating: 4.5, reviewCount: 620, stock: true, badge: null,
    description: 'ThinkPad X1 is built for business users who value durability and keyboard comfort. It delivers enterprise security and reliable day-long productivity.',
    specs: { display: '14" WUXGA IPS', processor: 'Intel Core i7', battery: '57Wh', storage: '1TB SSD' },
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400',
  },
  {
    id: 'p9', name: 'Sony WH-1000XM5', brand: 'Sony', category: 'Headphones', price: 28999, originalPrice: 34999, discount: 17, rating: 4.8, reviewCount: 3250, stock: true, badge: 'Best Seller',
    description: 'Sony XM5 headphones provide industry-leading noise cancellation and refined sound. They are perfect for travel, calls, and focused work sessions.',
    specs: { display: 'Over-ear', processor: 'Integrated V1', battery: '30 hours' },
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    id: 'p10', name: 'Apple AirPods Pro', brand: 'Apple', category: 'Headphones', price: 22999, originalPrice: 26999, discount: 15, rating: 4.7, reviewCount: 2874, stock: true, badge: 'Top Rated',
    description: 'AirPods Pro offer adaptive transparency and spatial audio in a compact design. They provide a seamless ecosystem experience for Apple users.',
    specs: { display: 'In-ear', processor: 'H2 Chip', battery: '6 hours + case' },
    image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400',
  },
  {
    id: 'p11', name: 'Bose QuietComfort', brand: 'Bose', category: 'Headphones', price: 24999, originalPrice: 29999, discount: 17, rating: 4.6, reviewCount: 1420, stock: false, badge: 'Limited',
    description: 'Bose QuietComfort headphones are known for comfort and signature balanced audio. They are crafted for long listening sessions without fatigue.',
    specs: { display: 'Over-ear', processor: 'Bose DSP', battery: '24 hours' },
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400',
  },
  {
    id: 'p12', name: 'JBL Charge 5', brand: 'JBL', category: 'Headphones', price: 13999, originalPrice: 17999, discount: 22, rating: 4.4, reviewCount: 1160, stock: true, badge: 'New Launch',
    description: 'JBL Charge 5 is a rugged portable speaker with punchy bass and long battery life. It is ideal for parties, travel, and outdoor use.',
    specs: { display: 'Portable Speaker', processor: 'JBL Pro Sound', battery: '20 hours' },
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
  },
  {
    id: 'p13', name: 'Apple Watch Series 9', brand: 'Apple', category: 'Watches', price: 41999, originalPrice: 46999, discount: 11, rating: 4.8, reviewCount: 1125, stock: true, badge: 'Best Seller',
    description: 'Apple Watch Series 9 brings faster performance and smart health insights. It helps you stay connected and active throughout your day.',
    specs: { display: '45mm Retina LTPO', processor: 'S9 SiP', battery: '18 hours', storage: '64GB' },
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
  },
  {
    id: 'p14', name: 'Samsung Galaxy Watch 6', brand: 'Samsung', category: 'Watches', price: 27999, originalPrice: 32999, discount: 15, rating: 4.5, reviewCount: 932, stock: true, badge: 'New Launch',
    description: 'Galaxy Watch 6 delivers a vibrant display with advanced fitness tracking features. It integrates deeply with Android devices for productivity and wellness.',
    specs: { display: '44mm Super AMOLED', processor: 'Exynos W930', battery: '40 hours', storage: '16GB' },
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400',
  },
  {
    id: 'p15', name: 'Garmin Fenix 7', brand: 'Garmin', category: 'Watches', price: 59999, originalPrice: 67999, discount: 12, rating: 4.7, reviewCount: 520, stock: true, badge: 'Top Rated',
    description: 'Garmin Fenix 7 is built for athletes with robust GPS and endurance metrics. Its rugged body and long battery suit extreme conditions.',
    specs: { display: '1.3" Memory-in-Pixel', processor: 'Garmin Gen 4', battery: '18 days', storage: '32GB' },
    image: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400',
  },
  {
    id: 'p16', name: 'Fitbit Sense 2', brand: 'Fitbit', category: 'Watches', price: 21999, originalPrice: 26999, discount: 19, rating: 4.3, reviewCount: 610, stock: true, badge: null,
    description: 'Fitbit Sense 2 focuses on stress tracking, sleep quality, and heart health data. It is a practical smartwatch for everyday wellness goals.',
    specs: { display: 'AMOLED Touch', processor: 'Fitbit OS', battery: '6 days', storage: 'Built-in Music Control' },
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400',
  },
];

export const categories = ['Mobiles', 'Laptops', 'Headphones', 'Watches'] as const;
