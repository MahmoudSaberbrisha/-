// بيانات الوحدات والصفحات المستخدمة في الواجهة
const modulesAndPagesData = [
  
  {
    moduleName: "system-administration",
    moduleTitle: "إدارة النظام",
    pages: [
      {
        pageName: "company-settings",
        pageTitle: "بيانات الشركة",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "branch-management",
        pageTitle: "الفروع",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "warehouse-management",
        pageTitle: "المستودعات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "user-management",
        pageTitle: "المستخدمون",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "roles-permissions",
        pageTitle: "الأدوار والصلاحيات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      
    ]
  },
  {
    moduleName: "inventory",
    moduleTitle: "إدارة المخازن",
    pages: [
      {
        pageName: "inventory-dashboard",
        pageTitle: "لوحة تحكم المخزون",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "inventory-settings",
        pageTitle: "الأعدادات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "product-management",
        pageTitle: "المنتجات والخدمات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "price-management",
        pageTitle: "قائمة الأسعار",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "opening-stock",
        pageTitle: "بضاعة أول المدة",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "inventory-transactions",
        pageTitle: "الحركات المخزنية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "movement-log",
        pageTitle: "سجل الحركات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "stocktaking",
        pageTitle: "الجرد والتسويات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "inventory-policies",
        pageTitle: "السياسات والأجراءات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "inventory-analytics",
        pageTitle: "البيانات والتحليل الذكي",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  },
  {
    moduleName: "suppliers",
    moduleTitle: "إدارة الموردين",
    pages: [
      {
        pageName: "suppliers-dashboard",
        pageTitle: "لوحة تحكم الموردين",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "suppliers-settings",
        pageTitle: "إعدادات الموردين",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "suppliers-management",
        pageTitle: "إضافة موردين",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "suppliers-payments",
        pageTitle: "مدفوعات الموردين",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "suppliers-evaluation",
        pageTitle: "تقييم الموردين",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "suppliers-contracts",
        pageTitle: "عقود الموردين",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "suppliers-reports",
        pageTitle: "تقارير الموردين",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  },
  {
    moduleName: "procurement",
    moduleTitle: "إدارة المشتريات",
    pages: [
      {
        pageName: "procurement-settings",
        pageTitle: "إعدادات المشتريات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "purchase-requisition",
        pageTitle: "طلبات الشراء",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "approval-workflow",
        pageTitle: "دورة الموافقات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "rfq-management",
        pageTitle: "طلب عروض الأسعار",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "purchase-orders",
        pageTitle: "أوامر الشراء",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "quick-purchase-orders",
        pageTitle: "أمر شراء سريع",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "goods-receipt",
        pageTitle: "استلام البضائع",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "invoice-processing",
        pageTitle: "معالجة الفواتير",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "purchase-returns",
        pageTitle: "مرتجع المشتريات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "debit-note",
        pageTitle: "إشعار مدين",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  },
  {
    moduleName: "crm",
    moduleTitle: "إدارة علاقات العملاء (CRM)",
    pages: [
      {
        pageName: "crm-dashboard",
        pageTitle: "لوحة تحكم CRM",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "customer-management",
        pageTitle: "إدارة العملاء",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "vehicle-management",
        pageTitle: "إدارة المركبات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "campaign-management",
        pageTitle: "الحملات التسويقية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "feedback-management",
        pageTitle: "تقييمات العملاء",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "survey-management",
        pageTitle: "إدارة الاستبيانات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "coupon-management",
        pageTitle: "إدارة الكوبونات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "subscription-management",
        pageTitle: "إدارة الاشتراكات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "loyalty-management",
        pageTitle: "إدارة نقاط الولاء",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "card-management",
        pageTitle: "إدارة البطاقات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  },
  {
    moduleName: "reception",
    moduleTitle: "إدارة الحجوزات",
    pages: [
      {
        pageName: "booking-dashboard",
        pageTitle: "لوحة تحكم الحجوزات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "create-booking",
        pageTitle: "إنشاء حجز جديد",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "bookings-list",
        pageTitle: "قائمة الحجوزات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "booking-calendar",
        pageTitle: "تقويم الحجوزات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "booking-analytics",
        pageTitle: "التحليلات والتقارير",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "table-management",
        pageTitle: "إدارة الطاولات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "shifts-list",
        pageTitle: "إدارة الورديات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "add-shift",
        pageTitle: "إضافة وردية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "shift-revenue",
        pageTitle: "إيرادات الوردية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "daily-shift-report",
        pageTitle: "تقرير الورديات اليومي",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  },

 
  {
    moduleName: "motorcycle-management",
    moduleTitle: "إدارة الدراجات النارية",
    pages: [
      {
        pageName: "motorcycle-management-dashboard",
        pageTitle: "لوحة تحكم الدراجات النارية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "motorcycle-management-motorcycles",
        pageTitle: "إدارة الدراجات النارية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "motorcycle-management-drivers",
        pageTitle: "إدارة السائقين",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "motorcycle-management-orders",
        pageTitle: "طلبات التوصيل",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "motorcycle-management-maintenance",
        pageTitle: "إدارة الصيانة",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  },
  {
    moduleName: "finance",
    moduleTitle: "الإدارة المالية",
    pages: [
      {
        pageName: "finance-dashboard",
        pageTitle: "لوحة تحكم المالية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "expense-management",
        pageTitle: "إدارة المصروفات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "revenue-management",
        pageTitle: "إدارة الإيرادات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "expense-reports",
        pageTitle: "تقارير المصروفات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "revenue-reports",
        pageTitle: "تقارير الإيرادات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "financial-analysis",
        pageTitle: "التحليل المالي",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "profit-loss",
        pageTitle: "الأرباح والخسائر",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  },
 
 
 
];

module.exports = modulesAndPagesData;
