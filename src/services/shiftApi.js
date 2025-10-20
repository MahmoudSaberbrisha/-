import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api/v1';

export const shiftApi = createApi({
  reducerPath: 'shiftApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  tagTypes: ['Shift'],
  endpoints: (builder) => ({
    // جلب جميع الورديات
    getAllShifts: builder.query({
      query: (params) => ({
        url: '/shifts',
        params
      }),
      providesTags: ['Shift']
    }),
    
    // جلب وردية محددة
    getShiftById: builder.query({
      query: (id) => `/shifts/${id}`,
      providesTags: ['Shift']
    }),
    
    // جلب الوردية الحالية
    getCurrentShift: builder.query({
      query: () => '/shifts/current',
      providesTags: ['Shift']
    }),
    
    // جلب إيرادات وردية محددة
    getShiftRevenue: builder.query({
      query: ({ shiftId, date }) => `/shifts/${shiftId}/revenue?date=${date}`,
      providesTags: ['Shift']
    }),
    
    // إنشاء وردية جديدة
    createShift: builder.mutation({
      query: (shiftData) => ({
        url: '/shifts',
        method: 'POST',
        body: shiftData
      }),
      invalidatesTags: ['Shift']
    }),
    
    // تحديث وردية
    updateShift: builder.mutation({
      query: ({ id, ...shiftData }) => ({
        url: `/shifts/${id}`,
        method: 'PUT',
        body: shiftData
      }),
      invalidatesTags: ['Shift']
    }),
    
    // حذف وردية
    deleteShift: builder.mutation({
      query: (id) => ({
        url: `/shifts/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['Shift']
    })
  })
});

export const {
  useGetAllShiftsQuery,
  useGetShiftByIdQuery,
  useGetCurrentShiftQuery,
  useGetShiftRevenueQuery,
  useCreateShiftMutation,
  useUpdateShiftMutation,
  useDeleteShiftMutation
} = shiftApi;

