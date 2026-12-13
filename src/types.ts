export interface Product {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  badgeColor?: 'primary' | 'secondary' | 'tertiary' | 'dark' | 'cuotas';
  image: string;
  altText: string;
  description: string;
  specs?: {
    height?: string;
    material?: string;
    finish?: string;
    printTech?: string;
    includes?: string;
  };
  freeShipping: boolean;
  installments?: string;
  isMuseum?: boolean;
  isNew?: boolean;
  colors?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}
