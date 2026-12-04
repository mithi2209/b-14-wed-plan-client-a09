


export interface Service {
  _id: string;
  serviceName: string;
  category: string;
  image: string;
  price: number;
  priceType: string;
  location: string;
  description: string;
  vendorId: string;
  status: string;
  isActive: boolean;
  createdAt?: string;
}
