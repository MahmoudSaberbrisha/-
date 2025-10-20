import { useState, useMemo } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

// Types for menu items
interface SubMenuItem {
  title: string;
  url: string;
  icon: any;
  color: string;
  description: string;
  badge?: string;
}

interface MenuItem {
  title: string;
  url?: string;
  icon: any;
  color?: string;
  description: string;
  submenu?: SubMenuItem[];
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}
import {
  Settings,
  Building,
  // Users,
  Palette,
  Database,
  Shield,
  Car,
  Bike,
  Sparkles,
  FileText,
  BarChart,
  Package,
  Calendar,
  CreditCard,
  Headphones,
  ChevronDown,
  ChevronLeft,
  Store,
  TrendingUp,
  Zap,
  Gem,
  Stars,
  Activity,
  // Wrench,
  MapPin,
  Users,
  DollarSign,
  Globe,
  Lock,
  ShoppingCart,
  CheckCircle,
  AlertTriangle,
  Award,
  Timer,
  Target,
  Bookmark,
  ArrowLeft,
  Receipt,
  Monitor,
  Clock,
  User,
  MessageSquare,
  Gift,
  Plus,
  Command,
  UserPlus,
  UserMinus,
  Bell,
  LogOut,
  HelpCircle,
  Languages,
  Moon,
  Sun,
  Shield as PrivacyIcon,
  Link,
  ExternalLink,
  Brain,
  Navigation2,
  Smartphone,
  Truck,
  Calculator,
  Receipt as ReceiptIcon,
  CreditCard as CreditCardIcon,
  FileText as FileTextIcon,
  Settings as AdminSettings,
  Archive,
  BarChart3,
  Building2,
  Wrench,
  TrendingUp as TrendingUpIcon,
  TrendingDown,
  Trash2,
  Unlock,
  RotateCcw,
  Scale,
  GitCompare,
  FileCheck,
  Rocket,
  Video,
  Table
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

// Main menu structure for Car Wash ERP with enhanced icons and styling
const menuSections: MenuSection[] = [
  {
    title: "",
    items: [
      {
        title: "الرئيسية",
        url: "/dashboard",
        icon: TrendingUp,
        color: "bg-gradient-to-r from-blue-500 to-cyan-500",
        description: "نظرة عامة شاملة على أداء النظام"
      },
    ],
  },
  {
    title: "إدارة النظام",
    items: [
      {
        title: "إدارة النظام",
        icon: Settings,
        url: "/settings",
        color: "bg-gradient-to-r from-amber-700 to-amber-500",
        description: "إعدادات النظام الشاملة",
        submenu: [
          { title: "بيانات الشركة", url: "/settings/company", icon: Building, color: "text-orange-500", description: "معلومات الشركة الأساسية" },
          { title: "الفروع", url: "/settings/branches", icon: Store, color: "text-green-500", description: "إدارة فروع الشركة" },
          { title: "المستودعات", url: "/settings/warehouses", icon: Package, color: "text-blue-500", description: "إعداد المستودعات" },
          { title: "المستخدمون", url: "/settings/users", icon: Users, color: "text-amber-600", description: "إدارة المستخدمين" },
          { title: "الأدوار والصلاحيات", url: "/settings/roles", icon: Shield, color: "text-red-500", description: "تحديد الصلاحيات" },
          { title: "إعدادات الثيمات", url: "/settings/themes", icon: Palette, color: "text-pink-500", description: "تخصيص المظهر" },
          { title: "إعدادات النظام العامة", url: "/settings/system", icon: Settings, color: "text-indigo-500", description: "إعدادات النظام والخدمات" },
          { title: "إعدادات الأجهزة الخارجية", url: "/settings/devices", icon: Monitor, color: "text-cyan-500", description: "ربط وإدارة الأجهزة الخارجية" },
          { title: "إعدادات متقدمة والأمان", url: "/settings/advanced", icon: Shield, color: "text-orange-500", description: "النسخ الاحتياطية والسياسات الأمنية" },
        ],
      },
    ],
  },
  {
    title: "إدارة المخازن",
    items: [
      {
        title: "إدارة المخازن",
        icon: Database,
        url: "/inventory",
        color: "bg-gradient-to-r from-cyan-500 to-blue-500",
        description: "إدارة شاملة للمخازن",
        submenu: [
          {
            title: "لوحة تحكم المخزون",
            url: "/inventory/dashboard",
            icon: BarChart,
            color: "text-blue-500",
            description: "مراقبة المخزون وتحليل البيانات"
          },
          {
            title: "الأعدادات",
            url: "/inventory/settings",
            icon: Settings,
            color: "text-gray-500",
            description: "إعدادات المخازن"
          },
          {
            title: "المنتجات والخدمات",
            url: "/items",
            icon: Package,
            color: "text-green-500",
            description: "إدارة المنتجات والخدمات"
          },
          {
            title: "قائمة الأسعار",
            url: "/inventory/price-list",
            icon: DollarSign,
            color: "text-emerald-500",
            description: "إدارة أسعار المنتجات والخدمات حسب الفروع"
          },
          {
            title: "بضاعة أول المدة",
            url: "/inventory/opening-stock",
            icon: FileText,
            color: "text-orange-500",
            description: "بضاعة أول المدة"
          },
          {
            title: "الحركات المخزنية",
            url: "/inventory-transactions",
            icon: Activity,
            color: "text-amber-600",
            description: "الحركات المخزنية"
          },
          {
            title: "سجل الحركات",
            url: "/inventory/movement-log",
            icon: FileText,
            color: "text-teal-500",
            description: "سجل الحركات"
          },
          {
            title: "الجرد والتسويات",
            url: "/inventory/stocktaking",
            icon: CheckCircle,
            color: "text-green-600",
            description: "الجرد والتسويات"
          },
          {
            title: "السياسات والأجراءات",
            url: "/inventory/policies",
            icon: Shield,
            color: "text-red-500",
            description: "السياسات والأجراءات"
          },
          {
            title: "البيانات والتحليل الذكي",
            url: "/inventory/analytics",
            icon: TrendingUp,
            color: "text-indigo-500",
            description: "البيانات والتحليل الذكي"
          },
        ],
      },
    ],
  },
  {
    title: "إدارة الموردين",
    items: [
      {
        title: "إدارة الموردين",
        icon: Gem,
        url: "/suppliers",
        color: "bg-gradient-to-r from-amber-600 to-amber-700",
        description: "إدارة شاملة للموردين والشركاء التجاريين",
        submenu: [
          {
            title: "لوحة تحكم الموردين",
            url: "/suppliers/dashboard",
            icon: BarChart,
            color: "text-indigo-500",
            description: "نظرة شاملة على حالة الموردين والعمليات"
          },
          {
            title: "إعدادات الموردين",
            url: "/suppliers?tab=settings",
            icon: Settings,
            color: "text-gray-500",
            description: "تصنيفات ومناطق التوريد وشروط الدفع"
          },
          {
            title: "إضافة موردين",
            url: "/suppliers?tab=suppliers",
            icon: Users,
            color: "text-blue-500",
            description: "تسجيل وإدارة بيانات الموردين"
          },
          {
            title: "مدفوعات الموردين",
            url: "/suppliers/payments",
            icon: CreditCard,
            color: "text-green-500",
            description: "إدارة وتتبع مدفوعات الموردين"
          },
          {
            title: "تقييم الموردين",
            url: "/suppliers/evaluation",
            icon: Award,
            color: "text-yellow-500",
            description: "تقييم أداء وجودة الموردين"
          },
          {
            title: "عقود الموردين",
            url: "/suppliers/contracts",
            icon: FileText,
            color: "text-amber-600",
            description: "إدارة عقود واتفاقيات الموردين"
          },
          {
            title: "تقارير الموردين",
            url: "/suppliers/reports",
            icon: BarChart,
            color: "text-indigo-500",
            description: "تقارير وتحليلات الموردين"
          }
        ],
      },
    ],
  },
  {
    title: "إدارة المشتريات",
    items: [
      {
        title: "إدارة المشتريات",
        icon: ShoppingCart,
        url: "/procurement",
        color: "bg-gradient-to-r from-orange-500 to-red-500",
        description: "إدارة شاملة للمشتريات",
        submenu: [
          {
            title: "إعدادات المشتريات",
            url: "/procurement/settings",
            icon: Settings,
            color: "text-gray-500",
            description: "إعدادات سياسات المشتريات"
          },
          {
            title: "طلبات الشراء",
            url: "/procurement/requisition",
            icon: FileText,
            color: "text-blue-500",
            description: "إنشاء وإدارة طلبات الشراء"
          },
          {
            title: "دورة الموافقات",
            url: "/procurement/approval",
            icon: CheckCircle,
            color: "text-green-500",
            description: "مراجعة وموافقة طلبات الشراء"
          },
          {
            title: "طلب عروض الأسعار",
            url: "/procurement/rfq",
            icon: DollarSign,
            color: "text-orange-500",
            description: "طلب ومقارنة عروض الأسعار"
          },
          {
            title: "أوامر الشراء",
            url: "/purchase-orders",
            icon: ShoppingCart,
            color: "text-red-500",
            description: "معالجة أوامر الشراء"
          },
          {
            title: "أمر شراء سريع",
            url: "/quick-purchase-orders",
            icon: Zap,
            color: "text-yellow-500",
            description: "إنشاء أمر شراء سريع بسيط",
            badge: "جديد"
          },
          {
            title: "استلام البضائع",
            url: "/goods-receipt",
            icon: Package,
            color: "text-emerald-500",
            description: "تتبع وإستلام البضائع"
          },
          {
            title: "معالجة الفواتير",
            url: "/invoice-processing",
            icon: FileText,
            color: "text-amber-600",
            description: "المطابقة الثلاثية ومعالجة الدفع"
          },
          {
            title: "مرتجع المشتريات",
            url: "/purchase-returns",
            icon: ArrowLeft,
            color: "text-orange-500",
            description: "إدارة مرتجعات المشتريات"
          },
          {
            title: "إشعار مدين",
            url: "/debit-note",
            icon: Receipt,
            color: "text-red-500",
            description: "إشعارات المدين والتسويات"
          },
        ],
      },
    ],
  },
  {
    title: "الإدارة المالية",
    items: [
      {
        title: "الإدارة المالية",
        icon: DollarSign,
        url: "/finance",
        color: "bg-gradient-to-r from-emerald-500 to-teal-600",
        description: "إدارة شاملة للمصروفات والإيرادات",
        submenu: [
          {
            title: "لوحة تحكم المالية",
            url: "/finance/dashboard",
            icon: BarChart3,
            color: "text-blue-500",
            description: "نظرة عامة على الوضع المالي"
          },
          {
            title: "إدارة المصروفات",
            url: "/finance/expenses",
            icon: TrendingDown,
            color: "text-red-500",
            description: "تسجيل وإدارة جميع المصروفات"
          },
          {
            title: "إدارة الإيرادات",
            url: "/finance/revenues",
            icon: TrendingUpIcon,
            color: "text-green-500",
            description: "تسجيل وإدارة جميع الإيرادات"
          },
          {
            title: "تقارير المصروفات",
            url: "/finance/expense-reports",
            icon: FileTextIcon,
            color: "text-orange-500",
            description: "تقارير تفصيلية للمصروفات"
          },
          {
            title: "تقارير الإيرادات",
            url: "/finance/revenue-reports",
            icon: Receipt,
            color: "text-emerald-500",
            description: "تقارير تفصيلية للإيرادات"
          },
          {
            title: "التحليل المالي",
            url: "/finance/analysis",
            icon: BarChart,
            color: "text-purple-500",
            description: "تحليل الأداء المالي والتوقعات"
          },
          {
            title: "الأرباح والخسائر",
            url: "/finance/profit-loss",
            icon: Calculator,
            color: "text-indigo-500",
            description: "قائمة الدخل والأرباح والخسائر"
          },
        ],
      },
    ],
  },
  {
    title: "إدارة علاقات العملاء (CRM)",
    items: [
      {
        title: "إدارة علاقات العملاء",
        icon: Users,
        url: "/crm",
        color: "bg-gradient-to-r from-amber-600 to-amber-800",
        description: "إدارة شاملة لعلاقات العملاء والمركبات",
        submenu: [
          {
            title: "لوحة تحكم CRM",
            url: "/crm/dashboard",
            icon: BarChart,
            color: "text-blue-500",
            description: "نظرة عامة على قاعدة العملاء ونشاطاتهم"
          },
          {
            title: "إدارة العملاء",
            url: "/crm/customers",
            icon: Users,
            color: "text-green-500",
            description: "إضافة وتعديل بيانات العملاء"
          },
          // {
          //   title: "إدارة المركبات",
          //   url: "/crm/vehicles", 
          //   icon: Car,
          //   color: "text-purple-500",
          //   description: "تسجيل وتتبع مركبات العملاء"
          // },
          // {
          //   title: "الحملات التسويقية",
          //   url: "/crm/campaigns",
          //   icon: Target,
          //   color: "text-orange-500",
          //   description: "إطلاق ومتابعة الحملات التسويقية"
          // },
          {
            title: "تقييمات العملاء",
            url: "/crm/feedback",
            icon: MessageSquare,
            color: "text-pink-500",
            description: "جمع وتحليل آراء العملاء"
          },
          // {
          //   title: "إدارة الاستبيانات",
          //   url: "/crm/surveys",
          //   icon: BarChart3,
          //   color: "text-purple-500",
          //   description: "إنشاء وإدارة الاستبيانات مع التحليل الذكي للردود"
          // },
          {
            title: "إدارة الكوبونات",
            url: "/crm/coupons",
            icon: Gift,
            color: "text-indigo-500",
            description: "إنشاء وإدارة كوبونات الخصم وبرامج الولاء"
          },
          {
            title: "إدارة الاشتراكات",
            url: "/crm/subscriptions",
            icon: CreditCard,
            color: "text-green-500",
            description: "إدارة اشتراكات العملاء وخطط الخدمات"
          },
          {
            title: "إدارة نقاط الولاء",
            url: "/crm/loyalty",
            icon: Stars,
            color: "text-yellow-500",
            description: "نظام نقاط الولاء ومكافآت العملاء"
          },
          {
            title: "إدارة البطاقات",
            url: "/crm/cards",
            icon: CreditCard,
            color: "text-amber-600",
            description: "بطاقات الاشتراك والهدايا والولاء"
          }
        ],
      },
    ],
  },
  {
    title: "إدارة الحجوزات",
    items: [
      {
        title: "إدارة الحجوزات",
        icon: Bookmark,
        url: "/reception/booking-dashboard",
        color: "bg-gradient-to-r from-amber-700 to-amber-500",
        description: "نظام شامل لإدارة الحجوزات والمواعيد",
        submenu: [
          {
            title: "لوحة تحكم الحجوزات",
            url: "/reception/booking-dashboard",
            icon: BarChart,
            color: "text-blue-500",
            description: "إحصائيات وتحليلات شاملة للحجوزات"
          },
          {
            title: "إنشاء حجز جديد",
            url: "/reception/create-booking",
            icon: Plus,
            color: "text-green-500",
            description: "إنشاء حجوزات جديدة بنظام متقدم"
          },
          {
            title: "قائمة الحجوزات",
            url: "/reception/bookings-list",
            icon: FileText,
            color: "text-amber-600",
            description: "عرض وإدارة جميع الحجوزات"
          },
          {
            title: "تقويم الحجوزات",
            url: "/reception/booking-calendar",
            icon: Calendar,
            color: "text-orange-500",
            description: "عرض تقويمي للحجوزات والمواعيد"
          },
          {
            title: "التحليلات والتقارير",
            url: "/reception/booking-analytics",
            icon: TrendingUp,
            color: "text-cyan-500",
            description: "تقارير مفصلة وتحليلات أداء الحجوزات"
          },
          {
            title: "إدارة الطاولات",
            url: "/reception/table-management",
            icon: Table,
            color: "text-indigo-500",
            description: "إدارة الطاولات وعدد الكج.مي في الفروع"
          },
          {
            title: "قائمة الورديات",
            url: "/shifts",
            icon: Clock,
            color: "text-purple-500",
            description: "عرض وإدارة جميع الورديات"
          },
          {
            title: "التقرير اليومي",
            url: "/shifts/daily-report",
            icon: BarChart3,
            color: "text-blue-500",
            description: "تقرير شامل للورديات اليومية"
          }
        ]
      },
    ],
  },
  {
    title: "إدارة الكافية المتنقلة",
    items: [
      {
        title: "الكافية المتنقلة",
        icon: Truck,
        url: "/mobile-wash",
        color: "bg-gradient-to-r from-emerald-500 to-teal-500",
        description: "نظام شامل لإدارة خدمات ال  المتنقل",
        submenu: [
          {
            title: "لوحة تحكم الكافية المتنقلة",
            url: "/mobile-wash/dashboard",
            icon: BarChart,
            color: "text-blue-500",
            description: "مؤشرات الأداء والإحصائيات الشاملة"
          },
          {
            title: "إدارة الحجوزات",
            url: "/mobile-wash/bookings",
            icon: Calendar,
            color: "text-green-500",
            description: "حجوزات الخدمة والمواعيد"
          },
          {
            title: "إدارة الأسطول",
            url: "/mobile-wash/fleet",
            icon: Truck,
            color: "text-orange-500",
            description: "متابعة المركبات والسائقين"
          },
          {
            title: "التتبع المباشر",
            url: "/mobile-wash/tracking",
            icon: Navigation2,
            color: "text-amber-600",
            description: "تتبع مباشر للمركبات والخدمات"
          },
          {
            title: "إدارة الجودة",
            url: "/mobile-wash/quality",
            icon: Award,
            color: "text-yellow-500",
            description: "ضمان الجودة ورضا العملاء"
          },
          {
            title: "التطبيق المحمول",
            url: "/mobile-wash/mobile-app",
            icon: Smartphone,
            color: "text-indigo-500",
            description: "إدارة تطبيق العملاء"
          }
        ]
      },
    ],
  },
  {
    title: "إدارة الدراجات النارية",
    items: [
      {
        title: "الدراجات النارية",
        icon: Bike,
        url: "/motorcycle-management",
        color: "bg-gradient-to-r from-orange-500 to-red-500",
        description: "نظام شامل لإدارة الدراجات النارية للتوصيل",
        submenu: [
          {
            title: "لوحة تحكم الدراجات النارية",
            url: "/motorcycle-management/dashboard",
            icon: BarChart,
            color: "text-blue-500",
            description: "مؤشرات الأداء والإحصائيات الشاملة"
          },
          {
            title: "إدارة الدراجات النارية",
            url: "/motorcycle-management/motorcycles",
            icon: Bike,
            color: "text-orange-500",
            description: "إدارة أسطول الدراجات النارية"
          },
          {
            title: "إدارة السائقين",
            url: "/motorcycle-management/drivers",
            icon: Users,
            color: "text-green-500",
            description: "إدارة سائقي التوصيل"
          },
          {
            title: "طلبات التوصيل",
            url: "/motorcycle-management/orders",
            icon: MapPin,
            color: "text-amber-600",
            description: "إدارة طلبات التوصيل"
          },
          {
            title: "إدارة الصيانة",
            url: "/motorcycle-management/maintenance",
            icon: Wrench,
            color: "text-yellow-500",
            description: "صيانة الدراجات النارية"
          }
        ]
      },
    ],
  },
  {
    title: "إدارة العمليات والمسارات",
    items: [
      {
        title: "إدارة العمليات والمسارات",
        icon: Settings,
        url: "/operations",
        color: "bg-gradient-to-r from-indigo-500 to-blue-500",
        description: "مراقبة المسارات وجدولة العمليات ومراقبة الجودة",
        submenu: [
          {
            title: "إدارة العمليات والمسارات",
            url: "/operations/management",
            icon: Settings,
            color: "text-indigo-500",
            description: "مراقبة المسارات وجدولة العمليات ومراقبة الجودة"
          },
          {
            title: "أوامر العمل",
            url: "/operations/work-orders",
            icon: FileText,
            color: "text-amber-600",
            description: "إدارة ومتابعة أوامر العمل والخدمات"
          }
        ],
      },
    ],
  },
  {
    title: "إدارة الاستقبال وخدمة العملاء",
    items: [
      {
        title: "إدارة الاستقبال",
        icon: Headphones,
        url: "/reception",
        color: "bg-gradient-to-r from-teal-500 to-cyan-500",
        description: "إدارة شاملة للاستقبال وخدمة العملاء",
        submenu: [
          {
            title: "لوحة تحكم الاستقبال المتكاملة",
            url: "/reception/dashboard",
            icon: BarChart,
            color: "text-blue-500",
            description: "نظام متكامل للاستقبال مع نقاط البيع وإدارة العملاء"
          },
          {
            title: "مركز التحكم المباشر",
            url: "/reception/live-control-center",
            icon: Command,
            color: "text-red-500",
            description: "إدارة احترافية للحجوزات والعمليات النشطة"
          },
          {
            title: "خدمة العملاء",
            url: "/reception/customer-service",
            icon: MessageSquare,
            color: "text-orange-500",
            description: "إدارة الشكاوى والاستفسارات والدعم الفوري"
          },
          {
            title: "تقارير الاستقبال",
            url: "/reception/reports",
            icon: BarChart,
            color: "text-teal-500",
            description: "تقارير أداء الاستقبال وخدمة العملاء"
          },
          {
            title: "تكامل الأنظمة",
            url: "/reception/system-integration",
            icon: Globe,
            color: "text-cyan-500",
            description: "ربط مع الأنظمة الخارجية والتطبيقات"
          },
          {
            title: "إشعارات العملاء",
            url: "/reception/notifications",
            icon: MessageSquare,
            color: "text-pink-500",
            description: "إرسال وإدارة إشعارات العملاء"
          }
        ],
      },
    ],
  },
  
];

export function AppSidebar() {
  
  const { state } = useSidebar();
  const location = useLocation();
  const navigate = useNavigate();
  const { canAccessPage, userPermissions, isLoadingPermissions, user } = useAuth();
  const [openMenus, setOpenMenus] = useState<string[]>([]);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState("ar");
  const collapsed = state === "collapsed";

  // الحصول على اسم المستخدم والوظيفة
  const userName = user?.name || user?.username || user?.email || "المستخدم";
  
  // التعامل مع role كـ object أو string
  let userRole = "مستخدم";
  if (user?.role) {
    if (typeof user.role === 'string') {
      userRole = user.role;
    } else if (typeof user.role === 'object' && user.role.roleName) {
      userRole = user.role.roleName;
    }
  } else if (user?.roleName) {
    userRole = user.roleName;
  }
  
  const userInitials = userName.split(' ').map((n: string) => n[0]).join('').substring(0, 2) || "أح";
  
  console.log('👤 AppSidebar - User data:', { 
    user, 
    userName, 
    userRole, 
    userInitials,
    userKeys: user ? Object.keys(user) : [],
    userRoleKeys: user?.role ? Object.keys(user.role) : []
  });

  // Handle button functions
  const handleNotifications = () => {
    // يمكن إضافة منطق فتح صفحة الإشعارات هنا
  };

  const handleThemeToggle = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleLanguageToggle = () => {
    const newLang = currentLanguage === "ar" ? "en" : "ar";
    setCurrentLanguage(newLang);
    document.documentElement.setAttribute('lang', newLang);
    document.documentElement.setAttribute('dir', newLang === "ar" ? 'rtl' : 'ltr');
  };

  const handleHelp = () => {
    window.open('https://help.raghwa.com', '_blank');
  };

  const handlePrivacyPolicy = () => {
    window.open('https://raghwa.com/privacy', '_blank');
  };

  const handleTermsPolicy = () => {
    window.open('https://raghwa.com/terms', '_blank');
  };

  const handleProfile = () => {
    navigate('/profile');
  };

  const handleAccountSettings = () => {
    navigate('/settings/account');
  };

  const { logout } = useAuth();

  const handleLogout = () => {
    logout(); // استخدام دالة تسجيل الخروج من AuthContext
    navigate('/login');
  };

  const toggleMenu = (menuTitle: string) => {
    setOpenMenus(prev =>
      prev.includes(menuTitle)
        ? prev.filter(item => item !== menuTitle)
        : [...prev, menuTitle]
    );
  };

  const isActive = (path: string) => location.pathname === path;
  const isSubmenuActive = (submenu: SubMenuItem[]) =>
    submenu?.some(item => location.pathname === item.url);

  // دالة لتحديد الوحدة من URL
  const getModuleFromUrl = (url: string): string | null => {
    if (!url) return null;
    
    // تحديد الوحدة من URL
    if (url === '/dashboard') {
      return 'dashboard'; // الرئيسية تنتمي لوحدة dashboard
    }
    
    // للمشتريات - يجب أن يكون أولاً لتجنب تضارب مع /settings
    if (url.includes('/procurement')) {
      return 'procurement';
    }
    if (url.includes('/purchase-orders') || url.includes('/quick-purchase-orders') || url.includes('/goods-receipt') || url.includes('/invoice-processing') || url.includes('/purchase-returns') || url.includes('/debit-note')) {
      return 'procurement';
    }
    
    // للإدارة المالية
    if (url.includes('/finance')) {
      return 'finance';
    }
    
    // للمخازن
    if (url.includes('/inventory')) {
      return 'inventory';
    }
    if (url.includes('/items')) {
      return 'inventory';
    }
    if (url.includes('/inventory-transactions')) {
      return 'inventory';
    }
    
    // للموردين
    if (url.includes('/suppliers')) {
      return 'suppliers';
    }
    
    // للـ CRM
    if (url.includes('/crm')) {
      return 'crm';
    }
    
    // للحجوزات - يجب أن يكون أولاً لتجنب تضارب مع reception-service
    if (url.includes('/reception/booking') ||url.includes('/reception/booking-dashboard') || url.includes('/reception/create-booking') || url.includes('/reception/bookings-list') || url.includes('/reception/booking-calendar') || url.includes('/reception/booking-analytics') || url.includes('/reception/table-management') || url.includes('/shifts')) {
      return 'reception';
    }
    
    // لخدمة الاستقبال - يجب أن يكون بعد الحجوزات
    if (url.includes('/reception') && !url.includes('/mobile-wash') && !url.includes('/reception/booking')) {
      return 'reception-service';
    }
    if (url.includes('/live-control-center') || url.includes('/customer-service') || url.includes('/reception/reports') || url.includes('/reception/system-integration') || url.includes('/customer-notifications')) {
      return 'reception-service';
    }
    
    // للكافية المتنقلة
    if (url.includes('/mobile-wash')) {
      return 'mobile-wash';
    }
    
    // للدراجات النارية
    if (url.includes('/motorcycle-management')) {
      return 'motorcycle-management';
    }
    
    // للعمليات
    if (url.includes('/operations')) {
      return 'operations';
    }
    
    // لنقاط البيع
    if (url.includes('/pos')) {
      return 'pos';
    }
    
    // للموارد البشرية
    if (url.includes('/hcm')) {
      return 'hcm';
    }
    
    // للحسابات
    if (url.includes('/accounts')) {
      return 'accounting';
    }
    
    // للأصول الثابتة
    if (url.includes('/fixed-assets')) {
      return 'accounting';
    }
    
    // للعمليات المحاسبية
    if (url.includes('/accounting-operations')) {
      return 'accounting';
    }
    
    // للتقارير المالية
    if (url.includes('/financial-reports')) {
      return 'accounting';
    }
    
    // للإدارة العامة
    if (url.includes('/administration')) {
      return 'administration';
    }
    
    // لتطوير الجودة
    if (url.includes('/quality-development')) {
      return 'quality-development';
    }
    
    // إدارة النظام - يجب أن يكون آخراً لتجنب تضارب مع الوحدات الأخرى
    if (url.includes('/dashboard') && !url.includes('/inventory') && !url.includes('/suppliers') && !url.includes('/crm') && !url.includes('/reception') && !url.includes('/mobile-wash') && !url.includes('/motorcycle-management') && !url.includes('/pos') && !url.includes('/hcm') && !url.includes('/accounts') && !url.includes('/fixed-assets') && !url.includes('/accounting-operations') && !url.includes('/financial-reports') && !url.includes('/administration') && !url.includes('/quality-development')) {
      return 'system-administration'; // باقي لوحات التحكم تنتمي لوحدة إدارة النظام
    }
    if (url.includes('/settings')) {
      return 'system-administration';
    }
    
    return null;
  };

  // دالة لتحديد الصفحة من URL
  const getPageFromUrl = (url: string): string | null => {
    if (!url) return null;
    
    // تحديد الصفحة من URL
    if (url === '/dashboard') {
      return 'main-dashboard';
    }
    
    // إدارة النظام - تطابق قاعدة البيانات
    if (url.includes('/company')) {
      return 'company-settings';
    }
    if (url.includes('/branches')) {
      return 'branch-management';
    }
    if (url.includes('/warehouses')) {
      return 'warehouse-management';
    }
    if (url.includes('/users')) {
      return 'user-management';
    }
    if (url.includes('/roles')) {
      return 'roles-permissions';
    }
    if (url.includes('/themes')) {
      return 'theme-settings';
    }
    if (url.includes('/system')) {
      return 'system-settings';
    }
    if (url.includes('/devices')) {
      return 'device-settings';
    }
    if (url.includes('/advanced')) {
      return 'advanced-settings';
    }
    
    // للمخازن - تطابق قاعدة البيانات
    if (url.includes('/dashboard') && url.includes('/inventory')) {
      return 'inventory-dashboard';
    }
    if (url.includes('/settings') && url.includes('/inventory')) {
      return 'inventory-settings';
    }
    if (url.includes('/items')) {
      return 'product-management';
    }
    if (url.includes('/price-list')) {
      return 'price-management';
    }
    if (url.includes('/opening-stock')) {
      return 'opening-stock';
    }
    if (url.includes('/inventory-transactions')) {
      return 'inventory-transactions';
    }
    if (url.includes('/movement-log')) {
      return 'movement-log';
    }
    if (url.includes('/stocktaking')) {
      return 'stocktaking';
    }
    if (url.includes('/policies') && url.includes('/inventory')) {
      return 'inventory-policies';
    }
    if (url.includes('/analytics') && url.includes('/inventory')) {
      return 'inventory-analytics';
    }
    
    // للموردين - تطابق قاعدة البيانات
    if (url.includes('/dashboard') && url.includes('/suppliers')) {
      return 'suppliers-dashboard';
    }
    if (url.includes('/suppliers') && url.includes('tab=settings')) {
      return 'suppliers-settings';
    }
    if (url.includes('/suppliers') && url.includes('tab=suppliers')) {
      return 'suppliers-management';
    }
    if (url.includes('/payments') && url.includes('/suppliers')) {
      return 'suppliers-payments';
    }
    if (url.includes('/evaluation')) {
      return 'suppliers-evaluation';
    }
    if (url.includes('/contracts')) {
      return 'suppliers-contracts';
    }
    if (url.includes('/reports') && url.includes('/suppliers')) {
      return 'suppliers-reports';
    }
    
    // للمشتريات - تطابق قاعدة البيانات
    if (url.includes('/settings') && url.includes('/procurement')) {
      return 'procurement-settings';
    }
    if (url.includes('/procurement/settings')) {
      return 'procurement-settings';
    }
    if (url.includes('/procurement') && url.includes('/settings')) {
      return 'procurement-settings';
    }
    if (url.includes('/requisition')) {
      return 'purchase-requisition';
    }
    if (url.includes('/approval')) {
      return 'approval-workflow';
    }
    if (url.includes('/rfq')) {
      return 'rfq-management';
    }
    if (url.includes('/purchase-orders')) {
      return 'purchase-orders';
    }
    if (url.includes('/quick-purchase-orders')) {
      return 'quick-purchase-orders';
    }
    if (url.includes('/goods-receipt')) {
      return 'goods-receipt';
    }
    if (url.includes('/invoice-processing')) {
      return 'invoice-processing';
    }
    if (url.includes('/purchase-returns')) {
      return 'purchase-returns';
    }
    if (url.includes('/debit-note')) {
      return 'debit-note';
    }
    
    // للإدارة المالية - تطابق قاعدة البيانات
    if (url.includes('/finance/dashboard')) {
      return 'finance-dashboard';
    }
    if (url.includes('/finance/expenses')) {
      return 'expense-management';
    }
    if (url.includes('/finance/revenues')) {
      return 'revenue-management';
    }
    if (url.includes('/finance/expense-reports')) {
      return 'expense-reports';
    }
    if (url.includes('/finance/revenue-reports')) {
      return 'revenue-reports';
    }
    if (url.includes('/finance/analysis')) {
      return 'financial-analysis';
    }
    if (url.includes('/finance/profit-loss')) {
      return 'profit-loss';
    }
    
    // للـ CRM - تطابق قاعدة البيانات
    if (url.includes('/dashboard') && url.includes('/crm')) {
      return 'crm-dashboard';
    }
    if (url.includes('/customers')) {
      return 'customer-management';
    }
    if (url.includes('/vehicles')) {
      return 'vehicle-management';
    }
    if (url.includes('/campaigns')) {
      return 'campaign-management';
    }
    if (url.includes('/feedback')) {
      return 'feedback-management';
    }
    if (url.includes('/survey')) {
      return 'survey-management';
    }
    if (url.includes('/coupons')) {
      return 'coupon-management';
    }
    if (url.includes('/subscriptions')) {
      return 'subscription-management';
    }
    if (url.includes('/loyalty')) {
      return 'loyalty-management';
    }
    if (url.includes('/cards')) {
      return 'card-management';
    }
    
    // للحجوزات - تطابق قاعدة البيانات
    if (url.includes('/booking-dashboard') && url.includes('/reception')) {
      return 'booking-dashboard';
    }
    if (url.includes('/create-booking')) {
      return 'create-booking';
    }
    if (url.includes('/bookings-list')) {
      return 'bookings-list';
    }
    if (url.includes('/booking-calendar')) {
      return 'booking-calendar';
    }
    if (url.includes('/booking-analytics')) {
      return 'booking-analytics';
    }
    if (url.includes('/table-management')) {
      return 'table-management';
    }
    if (url.includes('/shifts') && !url.includes('/revenue')) {
      return 'shifts-list';
    }
    if (url.includes('/shifts') && url.includes('/revenue')) {
      return 'shift-revenue';
    }
    if (url.includes('/shifts/add')) {
      return 'add-shift';
    }
    
    if (url.includes('/reception') && !url.includes('/mobile-wash') && !url.includes('/booking')) {
      return 'reception-dashboard';
    }
    if (url.includes('/live-control-center')) {
      return 'live-control-center';
    }
    if (url.includes('/customer-service')) {
      return 'customer-service';
    }
    if (url.includes('/reception/reports')) {
      return 'reception-reports';
    }
    if ( url.includes('/system-integration')) {
      return 'system-integrations';
    }
    if (url.includes('/customer-notifications')) {
      return 'customer-notifications';
    }
    
    // للكافية المتنقلة - تطابق قاعدة البيانات
    if (url.includes('/dashboard') && url.includes('/mobile-wash')) {
      return 'mobile-wash-dashboard';
    }
    if (url.includes('/bookings') && url.includes('/mobile-wash')) {
      return 'mobile-wash-bookings';
    }
    if (url.includes('/fleet')) {
      return 'fleet-management';
    }
    if (url.includes('/tracking')) {
      return 'live-tracking';
    }
    if (url.includes('/quality') && url.includes('/mobile-wash')) {
      return 'quality-management';
    }
    if (url.includes('/mobile-app')) {
      return 'mobile-app-management';
    }
    
    // للدراجات النارية
    if (url.includes('/dashboard') && url.includes('/motorcycle-management')) {
      return 'motorcycle-management-dashboard';
    }
    if (url.includes('/motorcycles') && url.includes('/motorcycle-management')) {
      return 'motorcycle-management-motorcycles';
    }
    if (url.includes('/drivers') && url.includes('/motorcycle-management')) {
      return 'motorcycle-management-drivers';
    }
    if (url.includes('/orders') && url.includes('/motorcycle-management')) {
      return 'motorcycle-management-orders';
    }
    if (url.includes('/maintenance') && url.includes('/motorcycle-management')) {
      return 'motorcycle-management-maintenance';
    }
    
    // للعمليات - تطابق قاعدة البيانات
    if (url.includes('/operations')) {
      return 'operations-management';
    }
    if (url.includes('/work-orders')) {
      return 'work-orders';
    }
    
    // لنقاط البيع - تطابق قاعدة البيانات
    if (url.includes('/dashboard') && url.includes('/pos')) {
      return 'pos-dashboard';
    }
    if (url.includes('/pos') && !url.includes('/dashboard') && !url.includes('/orders') && !url.includes('/shifts') && !url.includes('/invoices') && !url.includes('/payments') && !url.includes('/operations') && !url.includes('/reports') && !url.includes('/settings')) {
      return 'pos-system';
    }
    if (url.includes('/orders')) {
      return 'active-orders';
    }
    if (url.includes('/shifts')) {
      return 'shift-management';
    }
    if (url.includes('/outstanding-invoices')) {
      return 'outstanding-invoices';
    }
    if (url.includes('/customer-payments')) {
      return 'customer-payments';
    }
    if (url.includes('/operations-log')) {
      return 'operations-log';
    }
    if (url.includes('/reports') && url.includes('/pos')) {
      return 'pos-reports';
    }
    if (url.includes('/pos-settings')) {
      return 'pos-settings';
    }
    
    // للموارد البشرية (HCM) - تطابق قاعدة البيانات
    if (url.includes('/dashboard') && url.includes('/hcm')) {
      return 'hcm-dashboard';
    }
    if (url.includes('/recruitment')) {
      return 'recruitment-management';
    }
    if (url.includes('/contracts')) {
      return 'contract-management';
    }
    if (url.includes('/employee-files')) {
      return 'employee-files';
    }
    if (url.includes('/payroll')) {
      return 'payroll-management';
    }
    if (url.includes('/attendance')) {
      return 'attendance-management';
    }
    if (url.includes('/performance')) {
      return 'performance-management';
    }
    if (url.includes('/offboarding')) {
      return 'offboarding-management';
    }
    if (url.includes('/self-service')) {
      return 'employee-self-service';
    }
    if (url.includes('/capital-management')) {
      return 'capital-management';
    }
    if (url.includes('/reports') && url.includes('/hcm')) {
      return 'hcm-reports';
    }
    
    // للحسابات - تطابق قاعدة البيانات
    if (url.includes('/dashboard') && url.includes('/accounts')) {
      return 'accounting-dashboard';
    }
    if (url.includes('/accounts')) {
      return 'accounts-management';
    }
    
    // للأصول الثابتة - تطابق قاعدة البيانات
    if (url.includes('/dashboard') && url.includes('/fixed-assets')) {
      return 'fixed-assets-dashboard';
    }
    if (url.includes('/fixed-assets')) {
      return 'fixed-assets-management';
    }
    
    // للعمليات المحاسبية - تطابق قاعدة البيانات
    if (url.includes('/dashboard') && url.includes('/accounting-operations')) {
      return 'accounting-operations-dashboard';
    }
    if (url.includes('/accounting-operations')) {
      return 'accounting-operations';
    }
    
    // للتقارير المالية - تطابق قاعدة البيانات
    if (url.includes('/dashboard') && url.includes('/financial-reports')) {
      return 'financial-reports-dashboard';
    }
    if (url.includes('/financial-reports')) {
      return 'financial-reports';
    }
    
    // للإدارة - تطابق قاعدة البيانات
    if (url.includes('/dashboard') && url.includes('/administration')) {
      return 'administration-dashboard';
    }
    if (url.includes('/administration')) {
      return 'administration-management';
    }
    
    // لتطوير الجودة - تطابق قاعدة البيانات
    if (url.includes('/quality-development')) {
      return 'quality-development';
    }
    
    // للمستندات - تطابق قاعدة البيانات
    if (url.includes('/documents')) {
      return 'document-management';
    }
    
    // للخدمات العامة - تطابق قاعدة البيانات
    if (url.includes('/general-services')) {
      return 'general-services';
    }
    
    // للمج.ملات - تطابق قاعدة البيانات
    if (url.includes('/correspondence')) {
      return 'correspondence-management';
    }
    
    // للمقارنة بين الفروع - تطابق قاعدة البيانات
    if (url.includes('/branch-comparison')) {
      return 'branch-comparison';
    }
    
    // لإدارة الفروع - تطابق قاعدة البيانات
    if (url.includes('/branch-management')) {
      return 'branch-management';
    }
    
    // لإدارة الشركة - تطابق قاعدة البيانات
    if (url.includes('/company-settings')) {
      return 'company-settings';
    }
    
    // لإعدادات الفروع - تطابق قاعدة البيانات
    if (url.includes('/branch-settings')) {
      return 'branch-settings';
    }
    
    // للإعدادات المتقدمة - تطابق قاعدة البيانات
    if (url.includes('/advanced-settings')) {
      return 'advanced-settings';
    }
    
    // لإعدادات الأجهزة - تطابق قاعدة البيانات
    if (url.includes('/device-settings')) {
      return 'device-settings';
    }
    
    // لإعدادات النظام - تطابق قاعدة البيانات
    if (url.includes('/system-settings')) {
      return 'system-settings';
    }
    
    // لإعدادات الثيمات - تطابق قاعدة البيانات
    if (url.includes('/theme-settings')) {
      return 'theme-settings';
    }
    
    // لإدارة المستخدمين - تطابق قاعدة البيانات
    if (url.includes('/user-management')) {
      return 'user-management';
    }
    
    // للأدوار والصلاحيات - تطابق قاعدة البيانات
    if (url.includes('/roles-permissions')) {
      return 'roles-permissions';
    }
    
    // لإدارة المستودعات - تطابق قاعدة البيانات
    if (url.includes('/warehouse-management')) {
      return 'warehouse-management';
    }
    
    return null;
  };

  // تصفية القوائم بناءً على صلاحيات المستخدم
  const filteredMenuSections = useMemo(() => {
    
    // إذا كان لا تزال الصلاحيات في التحميل، لا نعرض أي شيء
    if (isLoadingPermissions) {
      return [];
    }

    // إذا لم يكن لديه صلاحيات، لا نعرض أي شيء
    if (!userPermissions || Object.keys(userPermissions).length === 0) {
      return [];
    }

    
    return menuSections.map(section => ({
      ...section,
      items: section.items.map(item => {
        if (item.submenu) {
          // تصفية القوائم الفرعية
          const filteredSubmenu = item.submenu.filter(subItem => {
            // تحديد الوحدة والصفحة من URL
            const moduleName = getModuleFromUrl(subItem.url);
            const pageName = getPageFromUrl(subItem.url);
            
           
            
            if (!moduleName || !pageName) {
              return false; // إذا لم نتمكن من تحديد الوحدة، لا نعرض العنصر
            }
            
            const hasAccess = canAccessPage(moduleName, pageName);
            
            // تحقق إضافي من الصلاحيات
            const hasModulePermission = userPermissions[moduleName];
            const hasPagePermission = hasModulePermission && hasModulePermission.pages && hasModulePermission.pages[pageName];
            
              
            // نعرض فقط الصفحات التي لدى المستخدم صلاحيات لها
            return hasAccess && hasPagePermission;
          });

          // إرجاع العنصر مع القوائم الفرعية المصفاة فقط إذا كان لديه قوائم فرعية
          if (filteredSubmenu.length === 0) {
            return null; // لا نعرض العنصر إذا لم يكن لديه قوائم فرعية
          }

          return {
            ...item,
            submenu: filteredSubmenu
          };
        } else {
          // للعناصر الرئيسية، نتحقق من الصلاحيات
          const moduleName = getModuleFromUrl(item.url || '');
          const pageName = getPageFromUrl(item.url || '');
          
          console.log('🔍 فحص العنصر الرئيسي:', {
            url: item.url,
            moduleName,
            pageName,
            hasModule: !!moduleName,
            hasPage: !!pageName
          });
          
          if (!moduleName || !pageName) {
            return false; // إذا لم نتمكن من تحديد الوحدة، لا نعرض العنصر
          }
          
          const hasAccess = canAccessPage(moduleName, pageName);
          
          console.log('🔍 فحص صلاحيات العنصر الرئيسي:', {
            moduleName,
            pageName,
            canAccessPage: hasAccess
          });
          
          return hasAccess ? item : null;
        }
      }).filter((item): item is MenuItem => item !== null && item !== false) // إزالة العناصر null و false
    })).filter(section => section.items.length > 0); // إزالة الأقسام الفارغة
  }, [userPermissions, isLoadingPermissions, canAccessPage, getModuleFromUrl, getPageFromUrl]);

  const getBadgeVariant = (badge: string) => {
    switch (badge) {
      case "جديد": return "bg-gradient-to-r from-green-500 to-emerald-500 text-white";
      case "متميز": return "bg-gradient-to-r from-yellow-500 to-orange-500 text-white";
      case "عاجل": return "bg-gradient-to-r from-red-500 to-rose-500 text-white";
      case "متقدم": return "bg-gradient-to-r from-amber-700 to-amber-500 text-white";
      case "تحليل": return "bg-gradient-to-r from-blue-500 to-cyan-500 text-white";
      case "إضافة": return "bg-gradient-to-r from-teal-500 to-green-500 text-white";
      default: return "bg-gradient-to-r from-gray-500 to-gray-600 text-white";
    }
  };

  return (
    <Sidebar className="border-l border-white/20  backdrop-blur-sm order-2 shadow-2xl" side="right">
      <SidebarHeader className="p-6 border-b border-white/20 bg-gradient-to-b from-[#3D2817] ">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img 
              src="/image.png" 
              alt="one million" 
              className="w-12 h-12 rounded-xl shadow-lg ring-2 ring-white/30 hover:ring-white/50 transition-all duration-200"
            />
          </div>
          {!collapsed && (
            <div className="text-right">
              <h3 className="font-bold text-xl text-white">
                one million
              </h3>
              <p className="text-sm text-white/80 font-medium">نظام إدارة مخازن المنتجات المتطور</p>
              <div className="flex items-center gap-1 mt-1">
                <Stars className="w-3 h-3 text-yellow-300" />
                <span className="text-xs text-yellow-200 font-semibold">نظام متطور</span>
              </div>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="custom-scrollbar overflow-y-auto bg-gradient-to-b from-[#3D2817]  max-h-[calc(100vh-120px)]">
        {isLoadingPermissions ? (
          // رسالة التحميل
          <div className="flex items-center justify-center h-32 text-white/70">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2"></div>
              <p className="text-sm">جاري تحميل الصلاحيات...</p>
            </div>
          </div>
        ) : filteredMenuSections.length === 0 ? (
          // رسالة عدم وجود صلاحيات
          <div className="flex items-center justify-center h-32 text-white/70">
            <div className="text-center">
              <Shield className="w-12 h-12 mx-auto mb-3 text-white/50" />
              <p className="text-sm font-medium mb-1">لا توجد صلاحيات</p>
              <p className="text-xs text-white/50">يرجى التواصل مع المدير لإعطائك الصلاحيات المناسبة</p>
            </div>
          </div>
        ) : (
          // عرض القوائم المصرح بها
          filteredMenuSections.map((section, sectionIndex) => (
          <SidebarGroup key={section.title} className="px-2 py-0.5">
            {!collapsed && section.title && (
              <SidebarGroupLabel className="text-white/70 font-bold text-xs uppercase tracking-wider mb-0.5 px-1">
                {section.title}
              </SidebarGroupLabel>
            )}
            <SidebarGroupContent className="space-y-0.5">
              <SidebarMenu>
                {section.items.map((item, itemIndex) => (
                  <SidebarMenuItem key={item.title}>
                    {item.submenu ? (
                      <Collapsible
                        open={openMenus.includes(item.title)}
                        onOpenChange={() => toggleMenu(item.title)}
                      >
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton
                            className={`group w-full justify-between p-3 rounded-xl transition-all duration-200 hover:shadow-md ${
                              isSubmenuActive(item.submenu)
                                ? "bg-white/20 text-white font-semibold shadow-lg border border-white/30"
                                : "hover:bg-white/10 text-white/90 hover:text-white"
                            }`}
                            onMouseEnter={() => setHoveredItem(item.title)}
                            onMouseLeave={() => setHoveredItem(null)}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`p-2 rounded-lg ${item.color || "bg-gradient-to-r from-gray-500 to-gray-600"} shadow-lg`}>
                                <item.icon className="w-4 h-4 text-white" />
                              </div>
                              {!collapsed && (
                                <div className="flex-1 text-right">
                                  <span className="font-medium">{item.title}</span>
                                </div>
                              )}
                            </div>
                            {!collapsed && (
                              <ChevronDown
                                className={`w-4 h-4 transition-all duration-200 ${
                                  openMenus.includes(item.title) ? "rotate-180 text-white" : "text-white/70"
                                }`}
                              />
                            )}
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="mt-2">
                          <SidebarMenuSub className="space-y-1 pr-4">
                            {item.submenu.map((subItem, subIndex) => (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton
                                  asChild
                                  className={`p-3 rounded-lg transition-all duration-200 ${
                                    isActive(subItem.url)
                                      ? "bg-white/20 text-white font-semibold shadow-lg border border-white/30"
                                      : "hover:bg-white/10 text-white/90 hover:text-white"
                                  }`}
                                  onMouseEnter={() => setHoveredItem(subItem.title)}
                                  onMouseLeave={() => setHoveredItem(null)}
                                >
                                  <NavLink to={subItem.url} className="flex items-center gap-3 w-full">
                                     <div className="relative">
                                        <subItem.icon className={`w-4 h-4 text-white/80 transition-colors duration-200`} />
                                        {isActive(subItem.url) && (
                                          <div className="absolute -inset-1 bg-white/20 rounded-full"></div>
                                        )}
                                     </div>
                                     <div className="flex-1 text-right">
                                       <span className="text-sm font-medium text-white">{subItem.title}</span>
                                     </div>
                                    {isActive(subItem.url) && (
                                      <CheckCircle className="w-3 h-3 text-green-500" />
                                    )}
                                  </NavLink>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </Collapsible>
                    ) : (
                      <SidebarMenuButton
                        asChild
                        className={`p-3 rounded-xl transition-all duration-200 hover:shadow-md ${
                          isActive(item.url || '')
                            ? "bg-white/20 text-white font-semibold shadow-lg border border-white/30"
                            : "hover:bg-white/10 text-white/90 hover:text-white"
                        }`}
                        onMouseEnter={() => setHoveredItem(item.title)}
                        onMouseLeave={() => setHoveredItem(null)}
                      >
                        <NavLink to={item.url || '/'} className="flex items-center gap-3 w-full">
                          <div className={`p-2 rounded-lg ${item.color || "bg-gradient-to-r from-gray-500 to-gray-600"} shadow-lg`}>
                            <item.icon className="w-4 h-4 text-white" />
                          </div>
                          {!collapsed && (
                            <div className="flex-1 text-right">
                              <span className="font-medium text-white">{item.title}</span>
                            </div>
                          )}
                          {isActive(item.url || '') && (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          )}
                        </NavLink>
                      </SidebarMenuButton>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )))}
      </SidebarContent>

      {/* Footer Section */}
      <SidebarFooter className="p-4 border-t border-white/10 bg-gradient-to-b from-[#3D2817] ">
        <div className="space-y-3">
          {/* User Profile Section */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className={`w-full justify-start gap-3 p-3 rounded-xl hover:bg-white/10 text-white transition-all duration-200 hover:scale-[1.02] ${
                  collapsed ? "px-2" : "px-3"
                }`}
              >
                <Avatar className="w-8 h-8">
                  <AvatarImage src="/api/placeholder/32/32" alt="المستخدم" />
                  <AvatarFallback className="bg-gradient-to-r from-amber-600 to-amber-800 text-white text-sm font-bold">
                    {userInitials}
                  </AvatarFallback>
                </Avatar>
                {!collapsed && (
                  <div className="flex-1 text-right">
                    <p className="text-sm font-medium text-white">{userName}</p>
                    <p className="text-xs text-white/70">{userRole}</p>
                  </div>
                )}
                {!collapsed && <ChevronDown className="w-4 h-4 text-white/70" />}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              align="end" 
              className="w-56 bg-gradient-to-b from-[#3D2817] via-[#5C3D2E] to-[#8B6F47]/95 backdrop-blur-sm border border-white/20 shadow-xl"
            >
              <DropdownMenuItem onClick={handleProfile} className="gap-3 text-white hover:bg-white/10 focus:bg-white/10 cursor-pointer">
                <User className="w-5 h-5 stroke-2" />
                <span className="font-medium">الملف الشخصي</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleAccountSettings} className="gap-3 text-white hover:bg-white/10 focus:bg-white/10 cursor-pointer">
                <Settings className="w-5 h-5 stroke-2" />
                <span className="font-medium">إعدادات الحساب</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/20" />
              <DropdownMenuItem onClick={handleLogout} className="gap-3 text-red-400 hover:bg-red-500/20 focus:bg-red-500/20 cursor-pointer">
                <LogOut className="w-5 h-5 stroke-2" />
                <span className="font-medium">تسجيل الخروج</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Quick Actions Row */}
          {!collapsed && (
            <div className="flex items-center justify-between gap-2">
              {/* Notifications */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleNotifications}
                className="relative p-2.5 rounded-xl hover:bg-white/10 text-white/80 hover:text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
                title="الإشعارات"
              >
                <Bell className="w-5 h-5 stroke-2" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white/20"></span>
              </Button>

              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleThemeToggle}
                className="p-2.5 rounded-xl hover:bg-white/10 text-white/80 hover:text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
                title="تبديل السمة"
              >
                {isDarkMode ? <Sun className="w-5 h-5 stroke-2" /> : <Moon className="w-5 h-5 stroke-2" />}
              </Button>

              {/* Language Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLanguageToggle}
                className="p-2.5 rounded-xl hover:bg-white/10 text-white/80 hover:text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
                title="تبديل اللغة"
              >
                <Languages className="w-5 h-5 stroke-2" />
              </Button>

              {/* Help */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleHelp}
                className="p-2.5 rounded-xl hover:bg-white/10 text-white/80 hover:text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
                title="المساعدة"
              >
                <HelpCircle className="w-5 h-5 stroke-2" />
              </Button>
            </div>
          )}

          {/* Collapsed Mode Icons */}
          {collapsed && (
            <div className="flex flex-col gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleNotifications}
                className="relative p-2.5 rounded-xl hover:bg-white/10 text-white/80 hover:text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
                title="الإشعارات"
              >
                <Bell className="w-5 h-5 stroke-2" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white/20"></span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleThemeToggle}
                className="p-2.5 rounded-xl hover:bg-white/10 text-white/80 hover:text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
                title="تبديل السمة"
              >
                {isDarkMode ? <Sun className="w-5 h-5 stroke-2" /> : <Moon className="w-5 h-5 stroke-2" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLanguageToggle}
                className="p-2.5 rounded-xl hover:bg-white/10 text-white/80 hover:text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
                title="تبديل اللغة"
              >
                <Languages className="w-5 h-5 stroke-2" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleHelp}
                className="p-2.5 rounded-xl hover:bg-white/10 text-white/80 hover:text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
                title="المساعدة"
              >
                <HelpCircle className="w-5 h-5 stroke-2" />
              </Button>
            </div>
          )}

          {/* Quick Links */}
          {!collapsed && (
            <>
              <Separator className="bg-white/10" />
              <div className="flex items-center justify-between text-xs">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handlePrivacyPolicy}
                  className="text-white/60 hover:text-white/80 p-2 h-auto font-normal hover:bg-white/10 rounded-lg transition-all duration-200 hover:scale-105"
                >
                  <Link className="w-4 h-4 stroke-2 mr-1" />
                  الخصوصية
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleTermsPolicy}
                  className="text-white/60 hover:text-white/80 p-2 h-auto font-normal hover:bg-white/10 rounded-lg transition-all duration-200 hover:scale-105"
                >
                  <ExternalLink className="w-4 h-4 stroke-2 mr-1" />
                  السياسة
                </Button>
              </div>
            </>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
