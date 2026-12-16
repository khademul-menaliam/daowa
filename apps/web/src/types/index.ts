// Shared frontend types. These mirror the planned NestJS /api/v1 DTOs so the
// mock service layer can later be swapped for live API calls.

export type MedicineCategory =
  | "General Medicine"
  | "Diabetes Care"
  | "Heart Care"
  | "Respiratory & Allergy"
  | "Gastric & Digestive";

export interface Medicine {
  id: string;
  brandName: string;
  genericName: string;
  strength: string;
  manufacturer: string;
  category: MedicineCategory;
  price: number;
  rxRequired: boolean;
  stock: number;
  packSize: string;
  dosageForm: string;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  uses: string[];
  dosage: string;
  sideEffects: string[];
  storage: string;
  pharmacy: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  degrees: string;
  bmdc: string;
  experienceYears: number;
  rating: number;
  reviews: number;
  fee: number;
  hospital: string;
  area: string;
  city: string;
  languages: string[];
  photo: string;
  availableToday: boolean;
  bio: string;
  focusAreas: string[];
  slots: string[];
}

export interface Pharmacy {
  id: string;
  name: string;
  address: string;
  area: string;
  city: string;
  rating: number;
  distanceKm: number;
  openNow: boolean;
  license: string;
  phone: string;
}

export interface CartItem {
  medicineId: string;
  brandName: string;
  genericName: string;
  strength: string;
  price: number;
  qty: number;
  rxRequired: boolean;
  image: string;
}

export interface OrderSummary {
  id: string;
  date: string;
  status: "Processing" | "Out for delivery" | "Delivered" | "Cancelled";
  items: { name: string; qty: number }[];
  total: number;
  pharmacy: string;
}

export interface Appointment {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  status: "Upcoming" | "Completed" | "Cancelled";
  type: "Video Consultation" | "In-person";
  fee: number;
}

export interface DoctorScheduleItem {
  id: string;
  patientName: string;
  age: number;
  gender: string;
  time: string;
  type: "Video Consultation" | "Follow-up" | "In-person";
  status: "Waiting" | "In consultation" | "Scheduled" | "Completed";
  reason: string;
  fee: number;
}

export interface PosProduct {
  id: string;
  brandName: string;
  genericName: string;
  strength: string;
  price: number;
  stock: number;
  batch: string;
  expiry: string;
  category: MedicineCategory;
}

export interface TenantBusiness {
  id: string;
  name: string;
  type: "Pharmacy" | "Clinic" | "Diagnostic";
  city: string;
  branches: number;
  status: "Active" | "Pending approval" | "Suspended";
  plan: "Starter" | "Growth" | "Enterprise";
  joined: string;
  monthlyRevenue: number;
}
