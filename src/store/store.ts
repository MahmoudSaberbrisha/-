import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { apiSlice } from "@/services/apiSlice";
import { loyaltyApi } from "@/services/loyaltyApi";
import { companyApi } from "@/services/companyApi";
import { branchesApi } from "@/services/branchesApi";
import { manufacturersApi } from "@/services/manufacturersApi";
import { brandsApi } from "@/services/brandsApi";
import { inventoryMovementApi } from "@/services/inventoryMovementApi";
import { supplierDashboardApi } from "@/services/supplierDashboardApi";
import { supplierReportsApi } from "@/services/supplierReportsApi";
import { supplierPaymentsApi } from "@/store/supplierPaymentsApi";
import { suppliersApi } from "@/store/suppliersApi";
import { supplierInvoicesApi } from "@/store/supplierInvoicesApi";
import { quickPurchaseOrdersApi } from "@/store/quickPurchaseOrdersApi.js";
import { expensesApi } from "@/store/expensesApi.js";
import { revenuesApi } from "@/store/revenuesApi.js";
import { motorcycleApi } from "@/services/motorcycleApi";
import { deliveryDriverApi } from "@/services/deliveryDriverApi";
import { deliveryOrderApi } from "@/services/deliveryOrderApi";
import { maintenanceApi } from "@/services/maintenanceApi";
import { shiftApi } from "@/services/shiftApi";
import { shiftSessionApi } from "@/services/shiftSessionApi";

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    [loyaltyApi.reducerPath]: loyaltyApi.reducer,
    [companyApi.reducerPath]: companyApi.reducer,
    [branchesApi.reducerPath]: branchesApi.reducer,
    [manufacturersApi.reducerPath]: manufacturersApi.reducer,
    [brandsApi.reducerPath]: brandsApi.reducer,
    [inventoryMovementApi.reducerPath]: inventoryMovementApi.reducer,
    [supplierDashboardApi.reducerPath]: supplierDashboardApi.reducer,
    [supplierReportsApi.reducerPath]: supplierReportsApi.reducer,
    [supplierPaymentsApi.reducerPath]: supplierPaymentsApi.reducer,
    [suppliersApi.reducerPath]: suppliersApi.reducer,
    [supplierInvoicesApi.reducerPath]: supplierInvoicesApi.reducer,
    [quickPurchaseOrdersApi.reducerPath]: quickPurchaseOrdersApi.reducer,
    [expensesApi.reducerPath]: expensesApi.reducer,
    [revenuesApi.reducerPath]: revenuesApi.reducer,
    [motorcycleApi.reducerPath]: motorcycleApi.reducer,
    [deliveryDriverApi.reducerPath]: deliveryDriverApi.reducer,
    [deliveryOrderApi.reducerPath]: deliveryOrderApi.reducer,
    [maintenanceApi.reducerPath]: maintenanceApi.reducer,
    [shiftApi.reducerPath]: shiftApi.reducer,
    [shiftSessionApi.reducerPath]: shiftSessionApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      loyaltyApi.middleware,
      companyApi.middleware,
      branchesApi.middleware,
      manufacturersApi.middleware,
      brandsApi.middleware,
      inventoryMovementApi.middleware,
      supplierPaymentsApi.middleware,
      suppliersApi.middleware,
      supplierInvoicesApi.middleware,
      quickPurchaseOrdersApi.middleware,
      expensesApi.middleware,
      revenuesApi.middleware,
      motorcycleApi.middleware,
      deliveryDriverApi.middleware,
      deliveryOrderApi.middleware,
      maintenanceApi.middleware,
      shiftApi.middleware,
      shiftSessionApi.middleware
    ),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
