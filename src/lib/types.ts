export type Category = {
  id: string;
  name: string;
  description: string;
  image: string;
  accent: string;
};

export type ProductSource = "Unsplash" | "Pexels" | "Pixabay" | "Local";

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  brand: string;
  unit: string;
  price: number;
  mrp?: number;
  rating: number;
  reviews: number;
  stock: number;
  badge?: string;
  tags: string[];
  image: string;
  images: string[];
  alt: string;
  source: ProductSource;
  description: string;
  specifications: Record<string, string>;
  createdAt: string;
  sales: number;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  category: string;
  content: string[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ProductReview = {
  id: string;
  productSlug: string;
  user: string;
  rating: number;
  title: string;
  comment: string;
  helpful: number;
  image?: string;
  date: string;
};

export type OrderStatus = "Pending" | "Confirmed" | "Shipped" | "Delivered" | "Cancelled";

export type Order = {
  id: string;
  date: string;
  status: OrderStatus;
  amount: number;
  items: Array<{ productId: string; quantity: number }>;
  tracking: Array<{ label: OrderStatus; date?: string; complete: boolean }>;
};

export type NotificationItem = {
  id: string;
  type: "order" | "offer" | "product" | "email";
  title: string;
  message: string;
  date: string;
  unread: boolean;
};

export type ApiEndpoint = {
  method: "GET" | "POST" | "PATCH" | "DELETE";
  path: string;
  description: string;
  body?: string;
};
