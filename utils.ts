import { Vehicle, PaymentParams } from './types';

// PA Defaults
export const PA_SALES_TAX_RATE = 0.06;
export const DOC_FEE = 464; // Approx 2024 PA cap
export const TAGS_TITLE_FEES = 300; // Estimate for title, reg, lien, messenger

// Interest Rate Estimations based on Credit Tier
export const RATES = {
  Excellent: { New: 5.9, Used: 7.49 }, // > 720
  Good: { New: 7.9, Used: 9.49 },      // 660 - 719
  Fair: { New: 10.9, Used: 12.99 },    // 620 - 659
  Poor: { New: 15.9, Used: 18.99 }     // < 620
};

export const calculateMonthlyPayment = (vehicle: Vehicle, params: PaymentParams) => {
  const price = vehicle.price;
  const tax = price * PA_SALES_TAX_RATE;
  const totalCost = price + tax + DOC_FEE + TAGS_TITLE_FEES;
  
  const down = parseFloat(params.downPayment) || 0;
  const trade = parseFloat(params.tradeInValue) || 0;
  
  const principal = totalCost - down - trade;
  
  if (principal <= 0) return {
    monthlyPayment: 0,
    principal: 0,
    totalCost: totalCost,
    tax: tax,
    rate: 0
  };

  // Get Rate
  const rateType = vehicle.type === 'New' ? 'New' : 'Used';
  const annualRate = RATES[params.creditTier][rateType];
  const monthlyRate = annualRate / 100 / 12;
  const term = params.term;

  const payment = (principal * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
  
  return {
    monthlyPayment: payment,
    principal: principal,
    totalCost: totalCost,
    tax: tax,
    rate: annualRate
  };
};
