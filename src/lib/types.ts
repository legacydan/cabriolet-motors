export interface Vehicle {
  slug: string;
  year: number;
  make: string;
  model: string;
  trim: string;
  price: number;
  mileage: number;
  exteriorColor: string;
  interiorColor: string;
  transmission: string;
  engine: string;
  drivetrain: string;
  fuelType: string;
  vin: string;
  description: string;
  features: string[];
  images: string[];
  status: "available" | "pending" | "sold";
}

export interface InquiryFormData {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}
