
export interface Product {
  id: number;
  name: string;
  nameAr: string;
  category: string;
  categoryAr: string;
  price: number;
  oldPrice?: number;
  image: string;
  description: string;
  descriptionAr: string;
  rating: number;
  featured?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Apple iPhone 16',
    nameAr: 'آيفون 16',
    category: 'Electronics',
    categoryAr: 'إلكترونيات',
    price: 42999,
    oldPrice: 45999,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=700',
    description: 'Premium smartphone with advanced camera and performance.',
    descriptionAr: 'هاتف ذكي متميز بكاميرا وأداء متطور.',
    rating: 4.8,
    featured: true
  },
  {
    id: 2,
    name: 'Wireless Headphones',
    nameAr: 'سماعات لاسلكية',
    category: 'Electronics',
    categoryAr: 'إلكترونيات',
    price: 2499,
    oldPrice: 2999,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700',
    description: 'High-quality wireless headphones with clear sound.',
    descriptionAr: 'سماعات لاسلكية بجودة صوت عالية.',
    rating: 4.6,
    featured: true
  },
  {
    id: 3,
    name: 'Classic Sports Shoes',
    nameAr: 'حذاء رياضي كلاسيكي',
    category: 'Fashion',
    categoryAr: 'أزياء',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700',
    description: 'Comfortable everyday sports shoes.',
    descriptionAr: 'حذاء رياضي مريح للاستخدام اليومي.',
    rating: 4.5,
    featured: true
  },
  {
    id: 4,
    name: 'Modern Backpack',
    nameAr: 'حقيبة ظهر عصرية',
    category: 'Fashion',
    categoryAr: 'أزياء',
    price: 950,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700',
    description: 'Stylish backpack for everyday use.',
    descriptionAr: 'حقيبة ظهر أنيقة للاستخدام اليومي.',
    rating: 4.4
  },
  {
    id: 5,
    name: 'Smart Watch',
    nameAr: 'ساعة ذكية',
    category: 'Electronics',
    categoryAr: 'إلكترونيات',
    price: 3299,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700',
    description: 'Smart watch with fitness tracking.',
    descriptionAr: 'ساعة ذكية لمتابعة نشاطك اليومي.',
    rating: 4.7,
    featured: true
  },
  {
    id: 6,
    name: 'Coffee Maker',
    nameAr: 'ماكينة قهوة',
    category: 'Home',
    categoryAr: 'المنزل',
    price: 2199,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700',
    description: 'Modern coffee maker for your home.',
    descriptionAr: 'ماكينة قهوة عصرية لمنزلك.',
    rating: 4.3
  },
  {
    id: 7,
    name: 'Travel Suitcase',
    nameAr: 'حقيبة سفر',
    category: 'Home',
    categoryAr: 'المنزل',
    price: 2750,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700',
    description: 'Durable suitcase for your trips.',
    descriptionAr: 'حقيبة سفر متينة لرحلاتك.',
    rating: 4.5
  },
  {
    id: 8,
    name: 'Sunglasses',
    nameAr: 'نظارة شمسية',
    category: 'Fashion',
    categoryAr: 'أزياء',
    price: 799,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700',
    description: 'Modern sunglasses with stylish design.',
    descriptionAr: 'نظارة شمسية بتصميم عصري.',
    rating: 4.2
  }
];
