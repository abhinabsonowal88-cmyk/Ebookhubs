export interface Product {
  id: string;
  title: string;
  slug: string;
  language: 'assamese' | 'english';
  description: string;
  assameseDescription: string;
  price: number;
  features: string[];
  examsCovered: string[];
  coverImage: string;
  pdfUrl: string;
  enabled: boolean;
  orderIndex: number;
}

export interface SamplePage {
  id: string;
  productId: string;
  title: string;
  imageUrl: string;
  language: 'assamese' | 'english';
  pageNumber: number;
  visible: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  exam: string;
  rating: number;
  comment: string;
  verified: boolean;
  createdAt: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  orderIndex: number;
}

export interface Order {
  id: string;
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  productId: string;
  productTitle: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  amount: number;
  currency: string;
  status: 'pending' | 'success' | 'failed';
  downloadToken: string;
  downloadCount: number;
  createdAt: string;
}

export interface Settings {
  storeName: string;
  supportEmail: string;
  supportWhatsApp: string;
  announcement: string;
}
