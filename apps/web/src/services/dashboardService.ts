import {
  upcomingOrders,
  upcomingAppointments,
  doctorSchedule,
  tenantBusinesses,
  posProducts,
} from "@/mocks/data";
import { mockDelay } from "@/lib/api-client";

// Integration points (Phase 3):
//   GET /customer/orders, /customer/appointments
//   GET /doctor/queue
//   GET /pos/products
//   GET /admin/tenants
export const dashboardService = {
  getCustomerOverview: () =>
    mockDelay({ orders: upcomingOrders, appointments: upcomingAppointments }),
  getDoctorQueue: () => mockDelay(doctorSchedule),
  getPosProducts: () => mockDelay(posProducts),
  getTenants: () => mockDelay(tenantBusinesses),
};
