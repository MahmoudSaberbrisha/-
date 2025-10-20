import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_CONFIG } from '../config/api.config';

export const shiftSessionApi = createApi({
  reducerPath: 'shiftSessionApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_CONFIG.BASE_URL}/api/v1/shift-sessions`,
    credentials: 'include',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['ShiftSession', 'CurrentSession', 'DailyReport'],
  endpoints: (builder) => ({
    // بدء جلسة وردية جديدة
    startShiftSession: builder.mutation({
      query: (data) => ({
        url: '/start',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['ShiftSession', 'CurrentSession'],
    }),

    // جلب الجلسة الحالية المفتوحة
    getCurrentSession: builder.query({
      query: (params) => ({
        url: '/current',
        params,
      }),
      providesTags: ['CurrentSession'],
    }),

    // جلب جلسة محددة
    getSessionById: builder.query({
      query: (id) => `/${id}`,
      providesTags: (result, error, id) => [{ type: 'ShiftSession', id }],
    }),

    // جلب جميع الجلسات مع فلترة
    getAllSessions: builder.query({
      query: (params) => ({
        url: '/',
        params,
      }),
      providesTags: ['ShiftSession'],
    }),

    // إغلاق جلسة وردية
    closeShiftSession: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/${id}/close`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['ShiftSession', 'CurrentSession', 'DailyReport'],
    }),

    // إغلاق تلقائي للجلسة
    autoCloseSession: builder.mutation({
      query: (id) => ({
        url: `/${id}/auto-close`,
        method: 'PUT',
      }),
      invalidatesTags: ['ShiftSession', 'CurrentSession', 'DailyReport'],
    }),

    // جلب التقرير اليومي
    getDailyReport: builder.query({
      query: (params) => ({
        url: '/daily-report',
        params,
      }),
      providesTags: ['DailyReport'],
    }),
  }),
});

export const {
  useStartShiftSessionMutation,
  useGetCurrentSessionQuery,
  useGetSessionByIdQuery,
  useGetAllSessionsQuery,
  useCloseShiftSessionMutation,
  useAutoCloseSessionMutation,
  useGetDailyReportQuery,
} = shiftSessionApi;

