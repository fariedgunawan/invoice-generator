export type ProductType = 'One time' | 'Recurring' | 'DR (Daily)';
export type ProductStatus = 'Production' | 'Suspend' | 'Terminate' | 'Delete';
export type DiscountType = 'Amount' | 'Percentage';
export type BillingFrequency = 'Monthly' | 'Quarterly' | 'Semester' | 'Yearly';
export type UnitType = 'Unit' | 'GB';
export type ThemeMode = 'light' | 'dark';
export type CalculationMethod = 'net-first' | 'gross-minus-discount';

export interface ProductItem {
  id: string;
  name: string;
  status: ProductStatus;
  terminateDate: string;
  type: ProductType;
  unit: UnitType;
  price: string;
  basicDiscountType: DiscountType;
  basicDiscountValue: string;
  quantity: string;
  dailyRateStartDate: string;
  dailyRateEndDate: string;
  additionalDiscountType: DiscountType;
  additionalDiscountValue: string;
  serviceCreditByInvoice?: Record<string, string>;
  salesOrderExpectedTotal: string;
}

export interface InvoiceCalculatorState {
  startDate: string;
  endDate: string;
  billingFrequency: BillingFrequency;
  cycleDay: string;
  taxRatePercent: string;
  deductedTaxRatePercent: string;
  targetCurrency: string;
  exchangeRate: string;
  terminateAllDate: string;
  calculationMethod: CalculationMethod;
  isBackdate: boolean;
  acknowledgeDate: string;
  items: ProductItem[];
}

export interface DateObject {
  year: number;
  month: number;
  day: number;
}

export interface InvoicePeriod {
  startDate: DateObject;
  endDate: DateObject;
  days: number;
  proRataFactor: number;
  isLastPeriod: boolean;
  issueDate?: DateObject;
  mergedPeriodCount?: number;
}

export interface CalculatedProductPeriodRow {
  unitPrice: number | "";
  basicDiscountPerUnit: number | "";
  netPricePerUnit: number | "";
  totalBasicDiscount: number;
  totalAfterBasicDiscount: number;
  additionalDiscountAmount: number;
  grandTotal: number;
  serviceCreditAmount: number;
  activeDays: number;
  proRataFactor: number;
  isUnitPriceProrated?: boolean;
  isFullContractRemainderAbsorbed?: boolean;
  activeStartDate?: DateObject;
  activeEndDate?: DateObject;
  isLastActivePeriod?: boolean;
}

export interface CalculatedProductItem {
  id?: string;
  name: string;
  status: ProductStatus;
  terminateDate: string;
  effectiveEndDate?: DateObject;
  calculationMethod: CalculationMethod;
  type: ProductType;
  unit: UnitType;
  price: number;
  quantity: number;
  basicDiscountType: DiscountType;
  basicDiscountValue: number;
  basicDiscountPerUnit: number;
  totalBasicDiscount: number;
  netPricePerUnit: number;
  duration: number;
  totalAfterBasicDiscount: number;
  additionalDiscountType: DiscountType;
  additionalDiscountValue: number;
  additionalDiscountAmount: number;
  grandTotal: number;
  serviceCreditByInvoice: Record<string, number>;
  serviceCreditSalesOrderAmount: number;
  basicDiscountRatio: number;
  salesOrderExpectedTotal: string;
  dailyRateStartDate: string;
  dailyRateEndDate: string;
  isUsed: boolean;
  isBillable: boolean;
  originalIndex: number;
  periodRows: CalculatedProductPeriodRow[];
}

export interface InvoiceFinancialSummary {
  oneTimeTotal: number;
  recurringTotal: number;
  dailyRateTotal: number;
  totalBasicDiscount: number;
  totalAdditionalDiscount: number;
  preTaxTotal: number;
  taxAmount: number;
  deductedTaxAmount: number;
  serviceCreditTotal: number;
  grandTotal: number;
  preTaxRaw: number;
  taxRaw: number;
  deductedTaxRaw: number;
  grandTotalRaw: number;
  label?: string;
  period?: InvoicePeriod;
  [key: string]: number | string | InvoicePeriod | undefined;
}

export interface BackdateStepLog {
  event: string;
  lastBillingDate: DateObject;
  lastInvoiceDate?: DateObject;
  nextInvoiceDate?: DateObject;
  remainingInvoices: number;
  remainingDays: number;
  invoiceLabel?: string;
  invoiceGrandTotal?: number;
}

export interface BackdateTraceResult {
  isBackdateEnabled: boolean;
  isBackdateApplied: boolean;
  acknowledgeDate?: DateObject;
  lastBillingDate: DateObject;
  basePeriods: InvoicePeriod[];
  rolledUpPeriodCount: number;
  steps: BackdateStepLog[];
}

export interface CalculationResult {
  warnings: string[];
  recurringDurationMonths: number;
  monthsPerInvoice: number;
  billingPeriods: InvoicePeriod[];
  allCalculatedItems: CalculatedProductItem[];
  activeCalculatedItems: CalculatedProductItem[];
  salesOrderSummary: InvoiceFinancialSummary;
  invoiceColumns: InvoiceFinancialSummary[];
  totalBasicDiscount: number;
  backdateTrace?: BackdateTraceResult;
}

export interface TableDisplayRow {
  id?: string;
  customClass?: string;
  isCurrency?: boolean;
  values: (string | number)[];
  rawValues?: (string | number)[];
}
