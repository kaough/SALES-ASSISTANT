export interface Vehicle {
  stockNumber: string;
  year: number;
  make: string;
  model: string;
  trim: string;
  vehicleStr: string; // Full string like "2024 BMW X5..."
  odometer: number;
  vin: string;
  exteriorColor: string;
  drivetrain: string;
  ageMonths?: number;
  price: number;
  type: 'New' | 'Used';
}

export interface CustomerProfile {
  name: string;
  email: string;
  phone: string;
  vehicleOfInterest: string;
  typePreference: 'New' | 'Used' | 'Both';
  mustHaveFeatures: string;
  primaryUse: string;
  colorPreference: string;
  priorities: {
    safety: number;
    comfort: number;
    performance: number;
    economics: number;
    appearance: number;
    dependability: number;
  };
  currentVehicle: {
    year: string;
    make: string;
    model: string;
    mileage: string;
    payment: string;
    status: 'Lease' | 'Finance' | 'Cash' | 'Owned';
    likes: string;
    dislikes: string;
  };
  budgetRange: string;
  timeline: string;
}

export interface Recommendation {
  stockNumber: string;
  matchScore: number;
  reasoning: string;
  pros: string[]; // Sales talking points
  tradeOffs: string[];
  comparisonToCurrent: string; // New field for comparing to customer's trade
}

export type CreditTier = 'Excellent' | 'Good' | 'Fair' | 'Poor';

export interface PaymentParams {
  creditTier: CreditTier;
  downPayment: string;
  tradeInValue: string;
  term: number;
}
