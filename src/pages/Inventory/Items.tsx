import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import {
  Search,
  Plus,
  Package,
  Car,
  Wrench,
  Edit,
  Eye,
  MoreVertical,
  Filter,
  Save,
  FileText,
  DollarSign,
  Clock,
  Image,
  Upload,
  Folder,
  Activity,
  TrendingUp,
  ShoppingCart,
  Info,
  Camera,
  X,
  Trash2,
  CheckCircle,
  Settings,
  PackageOpen,
  ArrowRightLeft,
  ClipboardCheck,
  Gem,
  ChevronDown,
  ArrowLeft,
  AlertTriangle,
  Droplets,
  Sparkles,
  Zap,
  Palette,
  RefreshCw,
  Star,
  Crown,
  Truck,
  Fuel,
  Brush,
  Scissors,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { AddItemForm } from "@/components/Inventory/AddItemForm";
import { ProductForm } from "@/components/Inventory/ProductForm";
import { useGetAllServicesQuery, useGetActiveServicesQuery } from "@/services/serviceApi";
import { useGetAllProductsQuery } from "@/services/productApi";
import { useGetAllSparePartsQuery } from "@/services/sparePartApi";
import { useGetAllConsumablesQuery } from "@/services/consumableApi";
import { ConsumableForm } from "@/components/Inventory/ConsumableForm";
import { SparePartForm } from "@/components/Inventory/SparePartForm";
import { getImageUrl } from "@/utils/imageHelpers";

interface Item {
  id: string;
  code: string;
  nameAr: string;
  nameEn: string;
  type: "خدمة" | "منتج" | "مستهلكات" | "مشروب ومنتجات";
  serviceType?: string;
  categoryTree?: string;
  category: string;
  subcategory?: string;
  unit: string;
  price: number;
  costPrice?: number;
  wholesalePrice?: number;
  discountPrice?: number;
  discountType?: "بدون خصم" | "نسبة" | "قيمة";
  discountValue?: number;
  taxType?: "مع ضريبة قيمة مضافة" | "بدون ضريبة";
  taxRate?: number;
  targetVehicle?: string;
  executionUnit?: string;
  attachments?: any[];
  adminNotes?: string;
  consumableMaterials?: any[];
  duration?: number;
  quantity?: number;
  minStock?: number;
  maxStock?: number;
  reorderPoint?: number;
  status: "نشط" | "غير نشط";
  description: string;
  barcode?: string;
  supplier?: string;
  manufacturer?: string;
  partNumber?: string;
  expiryDate?: string;
  warehouse?: string;
  image?: string;
  appliedBranches: string[];
  applyToAllBranches: boolean;
  consumables?: ConsumableItem[];
}

interface ConsumableItem {
  itemId: string;
  itemName: string;
  quantity: number;
  unit: string;
  cost: number;
}

const Items = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState("list");
  const [activeSubTab, setActiveSubTab] = useState("services");
  const [searchTerm, setSearchTerm] = useState("");
  
  // تسجيل تغيير البحث
  useEffect(() => {
    console.log("🔍 تغيير البحث:", searchTerm);
  }, [searchTerm]);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [mainCategoryFilter, setMainCategoryFilter] = useState("all");
  const [subCategoryFilter, setSubCategoryFilter] = useState("all");
  const [serviceTypeFilter, setServiceTypeFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [branchFilter, setBranchFilter] = useState("all");
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [selectedItemType, setSelectedItemType] = useState<string>("");
  const [isAddItemDialogOpen, setIsAddItemDialogOpen] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [viewingItem, setViewingItem] = useState<Item | null>(null);
  const [deletingItem, setDeletingItem] = useState<Item | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
  const [selectedItemForLog, setSelectedItemForLog] = useState<Item | null>(
    null
  );
  const [isActivityLogDialogOpen, setIsActivityLogDialogOpen] = useState(false);

  // Handle URL parameters
  useEffect(() => {
    const tab = searchParams.get("tab");
    if (
      tab &&
      [
        "services",
        "products",
        "add",
        "activity-log",
        "unit-templates",
        "consumption",
        "reports",
      ].includes(tab)
    ) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  // Reset form state when changing tabs
  useEffect(() => {
    if (activeTab !== "add") {
      setEditingItem(null);
      setShowAddForm(false);
    }
    
    // إعادة تعيين البحث عند تغيير التبويبات
    if (activeTab === "list") {
      console.log("🔄 إعادة تعيين البحث عند تغيير التبويب إلى:", activeTab);
      setSearchTerm("");
    }
  }, [activeTab]);

  // Items list - سيتم ملؤها من API
  const [items, setItems] = useState<Item[]>([]);

  // عرض البيانات عند بدء التطبيق
  useEffect(() => {
    console.log("🏠 البيانات المُحملة:", items);
    console.log("🔍 أنواع العناصر:", {
      خدمات: items.filter(item => item.type === "خدمة").length,
      منتجات: items.filter(item => item.type === "منتج").length,
      مستهلكات: items.filter(item => item.type === "مستهلكات").length,
      "مشروب ومنتجات": items.filter(item => item.type === "مشروب ومنتجات").length
    });
    items.forEach(item => {
      console.log(`🔍 فحص العنصر:`, {
        id: item.id,
        type: item.type,
        typeLength: item.type?.length,
        nameAr: item.nameAr,
        code: item.code,
        isSparePart: item.type === "   مشروب ومنتجات",
        typeComparison: `"${item.type}" === "   مشروب ومنتجات" = ${item.type === "   مشروب ومنتجات"}`
      });
    });
  }, [items]);

  // Fetch real data
  const { data: servicesData, isLoading: isServicesLoading } = useGetAllServicesQuery(undefined);
  const { data: activeServicesData } = useGetActiveServicesQuery(undefined);
  const { data: productsData, isLoading: isProductsLoading } = useGetAllProductsQuery(undefined);
  const { data: sparePartsData, isLoading: isSparePartsLoading } = useGetAllSparePartsQuery(undefined);
  const { data: consumablesData, isLoading: isConsumablesLoading } = useGetAllConsumablesQuery(undefined);


  // Normalize helper
  const normalize = (data: any, key?: string) => {
    if (!data) return [] as any[];
    if (Array.isArray(data)) return data as any[];
    if (key) {
      const fromRoot = (data as any)[key];
      if (Array.isArray(fromRoot)) return fromRoot as any[];
      const fromDataKey = (data as any)?.data && (data as any).data[key];
      if (Array.isArray(fromDataKey)) return fromDataKey as any[];
    }
    if (Array.isArray((data as any)?.data)) return (data as any).data as any[];
    return [] as any[];
  };

  // Map services/products to unified Item shape
  useEffect(() => {
    let servicesArr = normalize(servicesData, "services");
    if (!servicesArr.length) {
      servicesArr = normalize(activeServicesData, "services");
    }
    const productsArr = normalize(productsData, "products");
    const sparePartsArr = normalize(sparePartsData, "spareParts");
    const consumablesArr = normalize(consumablesData, "data");
    
    console.log("🔍 البيانات المُستلمة:", {
      services: servicesArr.length,
      products: productsArr.length,
      spareParts: sparePartsArr.length,
      consumables: consumablesArr.length,
      servicesData,
      productsData,
      sparePartsData,
      consumablesData
    });

    console.log("🔍 المواد المستهلكة المجلوبة:", {
      consumablesArr: consumablesArr.slice(0, 3),
      totalConsumables: consumablesArr.length
    });

    const mappedServices: Item[] = servicesArr.map((s: any) => ({
      id: String(s.id ?? s.serviceCode ?? cryptoRandomId()),
      code: String(s.serviceCode ?? s.code ?? ""),
      nameAr: String(s.arabicName ?? s.name_ar ?? s.nameAr ?? ""),
      nameEn: String(s.englishName ?? s.name_en ?? s.nameEn ?? ""),
      type: "خدمة",
      serviceType: s.serviceType ?? "",
      category: String(s.category?.name_ar ?? s.categoryName ?? ""),
      unit: String(s.unit ?? "خدمة"),
      price: Number(s.price ?? 0),
      duration: Number(s.duration ?? 0),
      status: (s.isActive === true || s.serviceStatus === "active") ? "نشط" : "غير نشط",
      description: String(s.description ?? ""),
      appliedBranches: [],
      applyToAllBranches: false,
      warehouse: undefined,
      image: s.imageUrl ?? s.image ?? undefined,
    }));

    const mappedProducts: Item[] = productsArr.map((p: any) => ({
      id: String(p.product_id ?? cryptoRandomId()),
      code: String(p.product_id ?? ""),
      nameAr: String(p.name_ar ?? ""),
      nameEn: String(p.name_en ?? ""),
      type: "منتج",
      category: String(p.category?.name_ar ?? ""),
      unit: String(p.unit_of_measure ?? "  "),
      price: Number(p.selling_price ?? 0),
      costPrice: Number(p.cost_price ?? 0),
      wholesalePrice: p.wholesale_price != null ? Number(p.wholesale_price) : undefined,
      quantity: Number(p.current_stock ?? 0),
      status: p.status === "active" ? "نشط" : "غير نشط",
      description: String(p.description ?? ""),
      barcode: p.barcode ?? undefined,
      supplier: p.supplier?.name_ar ?? undefined,
      manufacturer: p.manufacturer?.name_ar ?? undefined,
      expiryDate: p.expiry_date ?? undefined,
      warehouse: undefined,
      appliedBranches: [],
      applyToAllBranches: false,
      image: p.image_url ?? undefined,
    }));

    const mappedConsumables: Item[] = consumablesArr.map((c: any) => ({
      id: String(c.id ?? c.code ?? cryptoRandomId()),
      code: String(c.code ?? ""),
      nameAr: String(c.nameAr ?? c.name_ar ?? ""),
      nameEn: String(c.nameEn ?? c.name_en ?? ""),
      type: "مستهلكات",
      category: String(c.category?.name_ar ?? c.categoryName ?? ""),
      unit: String(c.unitId ?? "  "),
      price: Number(c.unitCost ?? 0),
      costPrice: Number(c.unitCost ?? 0),
      quantity: Number(c.currentStock ?? 0),
      minStock: Number(c.minStock ?? 0),
      maxStock: Number(c.maxStock ?? 0),
      reorderPoint: Number(c.reorderPoint ?? 0),
      status: c.isActive ? "نشط" : "غير نشط",
      description: String(c.description ?? ""),
      supplier: c.supplier?.name_ar ?? undefined,
      warehouse: c.warehouse?.name_ar ?? undefined,
      appliedBranches: [],
      applyToAllBranches: false,
      image: c.attachmentImage ?? c.imageUrl ?? c.image ?? undefined,
    }));

    



    // دمج البيانات من API مع البيانات المحلية
    const finalItems = [
      ...mappedServices,
      ...mappedProducts,
      ...mappedConsumables,
    ];
    
    console.log("📦 العناصر النهائية:", {
      services: mappedServices.length,
      products: mappedProducts.length,
      consumables: mappedConsumables.length,
      total: finalItems.length
    });
    
    // إذا كانت هناك بيانات من API، ندمجها مع البيانات المحلية
    if (finalItems.length > 0) {
      // دمج البيانات من API مع البيانات المحلية
      const localItems = items.filter(item => 
        !finalItems.some(apiItem => apiItem.code === item.code)
      );
      const mergedItems = [...finalItems, ...localItems];
      console.log("🔄 دمج البيانات:", {
        apiItems: finalItems.length,
        localItems: localItems.length,
        mergedTotal: mergedItems.length
      });
      setItems(mergedItems);
    } else {
      console.log("⚠️ لا توجد بيانات من API، الاحتفاظ بالبيانات المحلية");
      // لا نقوم بتحديث items إذا لم تكن هناك بيانات من API
      // البيانات المحلية ستبقى كما هي
    }
    
    // إذا لم تكن هناك بيانات من API، نعرض رسالة
    if (!mappedServices.length && !mappedProducts.length && !mappedConsumables.length ) {
      console.log("⚠️ لا توجد بيانات من API");
      setItems([]);
    }
  }, [servicesData, productsData, consumablesData]);

  // Simple random id fallback
  const cryptoRandomId = () => Math.random().toString(36).slice(2);

  // Branches data
  const branches = [
    { value: "main", label: "الفرع الرئيسي - الدمام" },
    { value: "riyadh", label: "فرع الرياض" },
    { value: "jeddah", label: "فرع جدة" },
    { value: "mecca", label: "فرع مكة" },
  ];

  // Service types
  const serviceTypes = [
    { value: "عادية", label: "خدمة عادية", color: "bg-gray-100 text-gray-800" },
    {
      value: "سريعة",
      label: "خدمة سريعة",
      color: "bg-orange-100 text-orange-800",
    },
    { value: "شاملة", label: "خدمة شاملة", color: "bg-blue-100 text-blue-800" },
    {
      value: "مميزة",
      label: "خدمة مميزة",
      color: "bg-purple-100 text-purple-800",
    },
    { value: "VIP", label: "خدمة VIP", color: "bg-yellow-100 text-yellow-800" },
  ];

  // Filters
  const filteredServices = items.filter((item) => {
    // إذا كان البحث فارغاً، نعرض جميع الخدمات
    const matchesSearch = searchTerm === "" || (
      (typeof item.nameAr === "string" && item.nameAr
        ? item.nameAr.toLowerCase().includes(searchTerm.toLowerCase())
        : false) ||
      (typeof item.nameEn === "string" && item.nameEn
        ? item.nameEn.toLowerCase().includes(searchTerm.toLowerCase())
        : false) ||
      (typeof item.code === "string"
        ? item.code.toLowerCase().includes(searchTerm.toLowerCase())
        : false)
    );
    
    const matchesBranch =
      branchFilter === "all" || (item.warehouse ? item.warehouse === branchFilter : true);
    const matchesServiceType =
      serviceTypeFilter === "all" || item.serviceType === serviceTypeFilter;
    return (
      item.type === "خدمة" &&
      matchesSearch &&
      matchesBranch &&
      matchesServiceType
    );
  });

  const filteredProducts = items.filter((item) => {
    // إذا كان البحث فارغاً، نعرض جميع المنتجات
    const matchesSearch = searchTerm === "" || (
      (typeof item.nameAr === "string" && item.nameAr
        ? item.nameAr.toLowerCase().includes(searchTerm.toLowerCase())
        : false) ||
      (typeof item.nameEn === "string" && item.nameEn
        ? item.nameEn.toLowerCase().includes(searchTerm.toLowerCase())
        : false) ||
      (typeof item.code === "string"
        ? item.code.toLowerCase().includes(searchTerm.toLowerCase())
        : false)
    );
    
    const matchesBranch =
      branchFilter === "all" || (item.warehouse ? item.warehouse === branchFilter : true);
    const matchesType = typeFilter === "all" || item.type === typeFilter;
    
    const isProductType = item.type === "منتج";
    
    if (isProductType) {
      console.log(`🔍 فحص ${item.type}:`, {
        name: item.nameAr,
        type: item.type,
        matchesSearch,
        matchesBranch,
        matchesType
      });
    }
    
    return (
      isProductType &&
      matchesSearch &&
      matchesBranch &&
      matchesType
    );
  });

  const filteredConsumables = items.filter((item) => {
    // إذا كان البحث فارغاً، نعرض جميع المستهلكات
    const matchesSearch = searchTerm === "" || (
      (typeof item.nameAr === "string" && item.nameAr
        ? item.nameAr.toLowerCase().includes(searchTerm.toLowerCase())
        : false) ||
      (typeof item.nameEn === "string" && item.nameEn
        ? item.nameEn.toLowerCase().includes(searchTerm.toLowerCase())
        : false) ||
      (typeof item.code === "string"
        ? item.code.toLowerCase().includes(searchTerm.toLowerCase())
        : false)
    );
    
    const matchesBranch =
      branchFilter === "all" || (item.warehouse ? item.warehouse === branchFilter : true);
    
    return (
      item.type === "مستهلكات" &&
      matchesSearch &&
      matchesBranch
    );
  });



  // عرض النتائج النهائية
  useEffect(() => {
    console.log("📊 نتائج الفلترة:", {
      "إجمالي العناصر": items.length,
      "الخدمات": filteredServices.length,
      "المنتجات": filteredProducts.length,
      "المستهلكات": filteredConsumables.length,
      "searchTerm": searchTerm,
      "branchFilter": branchFilter
    });
    
    // إذا لم تكن هناك مشروب ومنتجات، نتأكد من أن البيانات المحلية موجودة
   
    
    // إضافة console.log لعرض جميع الأنواع
    console.log("📋 عرض جميع الأنواع:", {
      "الخدمات": filteredServices.length,
      "المنتجات": filteredProducts.length,
      "المستهلكات": filteredConsumables.length,
    });
  }, [items, filteredServices, filteredProducts, filteredConsumables, searchTerm, branchFilter]);

  // Helper functions
  const getServiceTypeColor = (serviceType: string) => {
    const type = serviceTypes.find((t) => t.value === serviceType);
    return type ? type.color : "bg-gray-100 text-gray-800";
  };

  const getStatusColor = (status: string) => {
    return status === "نشط"
      ? "bg-green-100 text-green-800 border-green-200"
      : "bg-red-100 text-red-800 border-red-200";
  };

  const calculateConsumablesCost = (consumables: ConsumableItem[] = []) => {
    return consumables.reduce((total, item) => total + item.cost, 0);
  };

  // Get service icon based on service type and name
  const getServiceIcon = (item: Item) => {
    const { serviceType, nameAr, type } = item;

    // خدمات ال 
    if (serviceType?.includes(" ") || nameAr.includes(" ")) {
      return (
        <Droplets className="w-8 h-8 text-white transition-transform duration-300 group-hover:rotate-12" />
      );
    }
    // خدمات التلميع والتجميل
    if (
      serviceType?.includes("تلميع") ||
      nameAr.includes("تلميع") ||
      nameAr.includes("تجميل")
    ) {
      return (
        <Sparkles className="w-8 h-8 text-white transition-transform duration-300 group-hover:rotate-12" />
      );
    }
    // خدمات الصيانة
    if (
      serviceType?.includes("صيانة") ||
      nameAr.includes("صيانة") ||
      nameAr.includes("إصلاح")
    ) {
      return (
        <Wrench className="w-8 h-8 text-white transition-transform duration-300 group-hover:rotate-12" />
      );
    }
    // خدمات التشحيم والزيت
    if (
      serviceType?.includes("تشحيم") ||
      nameAr.includes("زيت") ||
      nameAr.includes("تشحيم")
    ) {
      return (
        <Fuel className="w-8 h-8 text-white transition-transform duration-300 group-hover:rotate-12" />
      );
    }
    // خدمات مميزة
    if (serviceType?.includes("مميزة") || serviceType?.includes("فاخرة")) {
      return (
        <Crown className="w-8 h-8 text-white transition-transform duration-300 group-hover:rotate-12" />
      );
    }
    // خدمات شاملة
    if (serviceType?.includes("شاملة") || serviceType?.includes("كاملة")) {
      return (
        <Star className="w-8 h-8 text-white transition-transform duration-300 group-hover:rotate-12" />
      );
    }

    // أيقونات حسب النوع
    switch (type) {
      case "منتج":
        return (
          <Package className="w-8 h-8 text-white transition-transform duration-300 group-hover:rotate-12" />
        );
      case "مستهلكات":
        return (
          <Droplets className="w-8 h-8 text-white transition-transform duration-300 group-hover:rotate-12" />
        );
      default:
        return (
          <Car className="w-8 h-8 text-white transition-transform duration-300 group-hover:rotate-12" />
        );
    }
  };

  const handleBackToDashboard = () => {
    navigate("/inventory");
  };

  const handleEdit = (item: Item) => {
    console.log('🔧 تعديل العنصر:', item);
    setEditingItem(item);
    setSelectedItemType(item.type);
    setShowAddForm(true);
    setActiveTab("add");
  };

  const handleViewDetails = (item: Item) => {
    setViewingItem(item);
    setIsDetailsDialogOpen(true);
  };

  const handleDelete = (item: Item) => {
    setDeletingItem(item);
    setIsDeleteDialogOpen(true);
  };

  const handleDuplicate = (item: Item) => {
    const duplicatedItem: Item = {
      ...item,
      id: Date.now().toString(),
      code: `${item.code}-COPY`,
      nameAr: `${item.nameAr} - نسخة`,
      nameEn: `${item.nameEn} - Copy`,
    };
    setItems((prev) => [...prev, duplicatedItem]);
    toast({
      title: "تم النسخ بنجاح",
      description: `تم نسخ الصنف "${item.nameAr}" بنجاح`,
    });
  };

  const handlePrintReport = (item: Item) => {
    // فتح نافذة طباعة مع تفاصيل الصنف
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head><title>تقرير الصنف - ${item.nameAr}</title></head>
          <body style="font-family: Arial; direction: rtl; text-align: right;">
            <h1>تقرير الصنف</h1>
            <p><strong>الكود:</strong> ${item.code}</p>
            <p><strong>الاسم بالعربية:</strong> ${item.nameAr}</p>
            <p><strong>الاسم بالإنجليزية:</strong> ${item.nameEn}</p>
            <p><strong>النوع:</strong> ${item.type}</p>
            <p><strong>السعر:</strong> ${item.price} جنيه</p>
            <p><strong>الحالة:</strong> ${item.status}</p>
            <p><strong>الوصف:</strong> ${item.description}</p>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
    toast({
      title: "تم إنشاء التقرير",
      description: `تم إنشاء تقرير الصنف "${item.nameAr}" للطباعة`,
    });
  };

  const handleActivityLog = (item: Item) => {
    setSelectedItemForLog(item);
    setIsActivityLogDialogOpen(true);
  };

  const handleAdvancedSettings = (item: Item) => {
    // فتح إعدادات متقدمة حقيقية
    setEditingItem({ ...item });
    setActiveTab("add");
    toast({
      title: "الإعدادات المتقدمة",
      description: `فتح الإعدادات المتقدمة للصنف "${item.nameAr}"`,
    });
  };

  const confirmDelete = () => {
    if (deletingItem) {
      setItems((prev) => prev.filter((item) => item.id !== deletingItem.id));
      toast({
        title: "تم حذف الصنف",
        description: `تم حذف الصنف "${deletingItem.nameAr}" بنجاح`,
      });
      setDeletingItem(null);
      setIsDeleteDialogOpen(false);
    }
  };

  // Activity Log Component
  const ActivityLogComponent = () => {
    const activities = [
      {
        id: 1,
        action: "لا توجد أنشطة",
        itemName: "لا توجد بيانات",
        itemCode: "N/A",
        user: "النظام",
        timestamp: new Date(),
        details: "سيتم عرض الأنشطة الحقيقية من قاعدة البيانات",
        type: "info",
        icon: Info,
        color: "blue",
      }
    ];

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">سجل الأنشطة</h2>
          <p className="text-gray-600">
            تتبع جميع العمليات على الأصناف والخدمات
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              الأنشطة الأخيرة ({activities.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg"
                >
                  <div className="p-2 rounded-lg bg-green-50 text-green-600">
                    <Plus className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">
                      {activity.action}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {activity.itemName} - {activity.itemCode}
                    </p>
                    <p className="text-sm text-gray-500">{activity.details}</p>
                    <div className="text-xs text-gray-400 mt-2">
                      بواسطة: {activity.user} •{" "}
                      {activity.timestamp.toLocaleString("ar-SA")}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/40 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-br from-emerald-400/10 to-blue-400/10 rounded-full blur-3xl"></div>
        {/* End of Selection */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-purple-400/5 to-pink-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto space-y-8 relative z-10">
        {/* Enhanced Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="flex items-center gap-6">
            <Button
              variant="outline"
              onClick={handleBackToDashboard}
              className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm border-gray-200/50 hover:bg-white hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <ArrowLeft className="h-4 w-4" />
              العودة للمخزون
            </Button>
            <div className="space-y-2">
              <h1 className="text-4xl font-black bg-gradient-to-r from-[#1e3a8a] via-[#2563eb] to-[#0ea5e9] bg-clip-text text-transparent">
                إدارة المنتجات والخدمات
              </h1>
              <p className="text-gray-600 text-lg font-medium">
                إضافة وإدارة جميع أنواع الأصناف والخدمات بتقنية متطورة
              </p>
              <div className="w-32 h-1 bg-gradient-to-r from-[#1e3a8a] to-[#0ea5e9] rounded-full"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* إجمالي الأصناف */}
            <Card className="group relative border-0 shadow-xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 dark:from-blue-950/30 dark:to-blue-900/30 overflow-hidden cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 opacity-0 group-hover:opacity-15 transition-opacity duration-700"></div>
              <div className="absolute top-3 right-3 w-3 h-3 bg-blue-400/70 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
              <div className="absolute bottom-2 left-2 w-2 h-2 bg-blue-300/50 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-1200"></div>

              <CardContent className="p-8 relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-sm group-hover:scale-125 group-hover:rotate-12 transition-all duration-700 shadow-lg group-hover:shadow-xl">
                    <Package className="h-8 w-8 text-blue-600 group-hover:animate-bounce" />
                  </div>
                  <div className="text-left">
                    <p className="text-4xl font-black text-blue-600 group-hover:scale-125 transition-transform duration-500 mb-1">
                      {items.length}
                    </p>
                    <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
                  </div>
                </div>
                <p className="text-sm font-bold text-blue-700/90 group-hover:text-blue-800 transition-colors duration-300">
                  إجمالي الأصناف
                </p>
                <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-center rounded-t-lg"></div>
              </CardContent>
            </Card>

            {/* الخدمات */}
            {/* استخدم أيقونة فنجان القهوة من Lucide (Coffee) لتمثيل الكافيه الكبير */}
            <Card className="group relative border-0 shadow-xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 bg-gradient-to-br from-emerald-50 via-emerald-100 to-emerald-200 dark:from-emerald-950/30 dark:to-emerald-900/30 overflow-hidden cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-700 opacity-0 group-hover:opacity-15 transition-opacity duration-700"></div>
              <div className="absolute top-3 right-3 w-3 h-3 bg-emerald-400/70 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

              <CardContent className="p-8 relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-sm group-hover:scale-125 group-hover:rotate-12 transition-all duration-700 shadow-lg group-hover:shadow-xl">
                    <Wrench className="h-8 w-8 text-emerald-600 group-hover:animate-bounce" />
                  </div>
                  <div className="text-left">
                    <p className="text-4xl font-black text-emerald-600 group-hover:scale-125 transition-transform duration-500 mb-1">
                      {items.filter((i) => i.type === "خدمة").length}
                    </p>
                    <div className="w-12 h-1 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full"></div>
                  </div>
                </div>
                <p className="text-sm font-bold text-emerald-700/90 group-hover:text-emerald-800 transition-colors duration-300">
                  الخدمات المتاحة
                </p>
                <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-emerald-500 via-emerald-600 to-emerald-700 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-center rounded-t-lg"></div>
              </CardContent>
            </Card>

            {/* المنتجات */}
            <Card className="group relative border-0 shadow-xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 bg-gradient-to-br from-purple-50 via-purple-100 to-purple-200 dark:from-purple-950/30 dark:to-purple-900/30 overflow-hidden cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-purple-600 to-purple-700 opacity-0 group-hover:opacity-15 transition-opacity duration-700"></div>
              <div className="absolute top-3 right-3 w-3 h-3 bg-purple-400/70 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

              <CardContent className="p-8 relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-sm group-hover:scale-125 group-hover:rotate-12 transition-all duration-700 shadow-lg group-hover:shadow-xl">
                    <ShoppingCart className="h-8 w-8 text-purple-600 group-hover:animate-bounce" />
                  </div>
                  <div className="text-left">
                    <p className="text-4xl font-black text-purple-600 group-hover:scale-125 transition-transform duration-500 mb-1">
                      {items.filter((i) => i.type === "منتج" || i.type === "مستهلكات" ).length}
                    </p>
                    <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full"></div>
                  </div>
                </div>
                <p className="text-sm font-bold text-purple-700/90 group-hover:text-purple-800 transition-colors duration-300">
                  المنتجات والمواد المستهلكة  
                </p>
                <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-center rounded-t-lg"></div>
              </CardContent>
            </Card>

            {/* إجمالي القيمة */}
            <Card className="group relative border-0 shadow-xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 bg-gradient-to-br from-amber-50 via-amber-100 to-amber-200 dark:from-amber-950/30 dark:to-amber-900/30 overflow-hidden cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 opacity-0 group-hover:opacity-15 transition-opacity duration-700"></div>
              <div className="absolute top-3 right-3 w-3 h-3 bg-amber-400/70 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

              <CardContent className="p-8 relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-sm group-hover:scale-125 group-hover:rotate-12 transition-all duration-700 shadow-lg group-hover:shadow-xl">
                    <DollarSign className="h-8 w-8 text-amber-600 group-hover:animate-bounce" />
                  </div>
                  <div className="text-left">
                    <p className="text-3xl font-black text-amber-600 group-hover:scale-125 transition-transform duration-500 mb-1">
                      {items
                        .reduce((total, item) => total + (item.price || 0), 0)
                        .toLocaleString()}
                    </p>
                    <div className="w-12 h-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"></div>
                  </div>
                </div>
                <p className="text-sm font-bold text-amber-700/90 group-hover:text-amber-800 transition-colors duration-300">
                  إجمالي القيمة (جنيه)
                </p>
                <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-center rounded-t-lg"></div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-gradient-to-r from-[#1e3a8a] via-[#2563eb] to-[#0ea5e9] p-2 rounded-2xl shadow-xl border-0 backdrop-blur-sm">
            <TabsTrigger
              value="list"
              className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-xl data-[state=active]:text-[#1e3a8a] data-[state=active]:border-[#0ea5e9]/30 data-[state=active]:border-2 transition-all duration-500 hover:scale-105 hover:shadow-lg rounded-xl py-3 px-4 font-bold group text-white hover:text-white hover:bg-white/10"
            >
              <Package className="w-4 h-4 transition-all duration-500 group-hover:rotate-12 group-data-[state=active]:animate-pulse group-data-[state=active]:text-[#0ea5e9]" />
              <span className="group-data-[state=active]:bg-gradient-to-r group-data-[state=active]:from-[#1e3a8a] group-data-[state=active]:to-[#0ea5e9] group-data-[state=active]:bg-clip-text group-data-[state=active]:text-transparent">
                قائمة الأصناف
              </span>
            </TabsTrigger>
            <TabsTrigger
              value="add"
              className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-xl data-[state=active]:text-[#1e3a8a] data-[state=active]:border-[#0ea5e9]/30 data-[state=active]:border-2 transition-all duration-500 hover:scale-105 hover:shadow-lg rounded-xl py-3 px-4 font-bold group text-white hover:text-white hover:bg-white/10"
            >
              <Plus className="w-4 h-4 transition-all duration-500 group-hover:rotate-90 group-data-[state=active]:animate-pulse group-data-[state=active]:text-[#0ea5e9]" />
              <span className="group-data-[state=active]:bg-gradient-to-r group-data-[state=active]:from-[#1e3a8a] group-data-[state=active]:to-[#0ea5e9] group-data-[state=active]:bg-clip-text group-data-[state=active]:text-transparent">
                إضافة جديد
              </span>
            </TabsTrigger>
            <TabsTrigger
              value="activity-log"
              className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-xl data-[state=active]:text-[#1e3a8a] data-[state=active]:border-[#0ea5e9]/30 data-[state=active]:border-2 transition-all duration-500 hover:scale-105 hover:shadow-lg rounded-xl py-3 px-4 font-bold group text-white hover:text-white hover:bg-white/10"
            >
              <Activity className="w-4 h-4 transition-all duration-500 group-hover:rotate-12 group-data-[state=active]:animate-pulse group-data-[state=active]:text-[#0ea5e9]" />
              <span className="group-data-[state=active]:bg-gradient-to-r group-data-[state=active]:from-[#1e3a8a] group-data-[state=active]:to-[#0ea5e9] group-data-[state=active]:bg-clip-text group-data-[state=active]:text-transparent">
                سجل الأنشطة
              </span>
            </TabsTrigger>
            <TabsTrigger
              value="reports"
              className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-xl data-[state=active]:text-[#1e3a8a] data-[state=active]:border-[#0ea5e9]/30 data-[state=active]:border-2 transition-all duration-500 hover:scale-105 hover:shadow-lg rounded-xl py-3 px-4 font-bold group text-white hover:text-white hover:bg-white/10"
            >
              <TrendingUp className="w-4 h-4 transition-all duration-500 group-hover:rotate-12 group-data-[state=active]:animate-pulse group-data-[state=active]:text-[#0ea5e9]" />
              <span className="group-data-[state=active]:bg-gradient-to-r group-data-[state=active]:from-[#1e3a8a] group-data-[state=active]:to-[#0ea5e9] group-data-[state=active]:bg-clip-text group-data-[state=active]:text-transparent">
                التقارير
              </span>
            </TabsTrigger>
          </TabsList>

          {/* Products List Tab */}
          <TabsContent value="list" className="space-y-6">
            {items.length === 0 ? (
              <Card>
                <CardContent className="text-center py-16">
                  <Package className="w-24 h-24 mx-auto text-gray-300 mb-6" />
                  <h3 className="text-2xl font-bold text-gray-600 mb-4">
                    لا توجد بيانات متاحة
                  </h3>
                  <p className="text-gray-500 mb-6">
                    لم يتم العثور على أي خدمات أو منتجات أو مستهلكات أو مشروب ومنتجات
                  </p>
                  <div className="flex justify-center gap-4">
                    <Button
                      onClick={() => setActiveTab("add")}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      إضافة صنف جديد
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => window.location.reload()}
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      تحديث الصفحة
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  قائمة الأصناف
                </CardTitle>
                <CardDescription>
                  عرض وإدارة جميع أنواع الأصناف: الخدمات، المنتجات، المستهلكات،  
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Sub Tabs for Different Item Types */}
                <Tabs value={activeSubTab} onValueChange={setActiveSubTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-4 bg-gradient-to-r from-slate-100 via-blue-50 to-cyan-50 p-1 rounded-xl shadow-lg border border-slate-200">
                    <TabsTrigger
                      value="services"
                      className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-blue-600 data-[state=active]:border-blue-200 data-[state=active]:border transition-all duration-300 hover:scale-105 rounded-lg py-2 px-3 font-medium text-slate-600 hover:text-blue-600"
                    >
                      <Car className="w-4 h-4" />
                      الخدمات
                      <Badge variant="secondary" className="ml-1">
                        {filteredServices.length}
                      </Badge>
                    </TabsTrigger>
                    <TabsTrigger
                      value="products"
                      className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-green-600 data-[state=active]:border-green-200 data-[state=active]:border transition-all duration-300 hover:scale-105 rounded-lg py-2 px-3 font-medium text-slate-600 hover:text-green-600"
                    >
                      <Package className="w-4 h-4" />
                      المنتجات
                      <Badge variant="secondary" className="ml-1">
                        {filteredProducts.length}
                      </Badge>
                    </TabsTrigger>
                    <TabsTrigger
                      value="consumables"
                      className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-purple-600 data-[state=active]:border-purple-200 data-[state=active]:border transition-all duration-300 hover:scale-105 rounded-lg py-2 px-3 font-medium text-slate-600 hover:text-purple-600"
                    >
                      <Droplets className="w-4 h-4" />
                      المستهلكات
                      <Badge variant="secondary" className="ml-1">
                        {filteredConsumables.length}
                      </Badge>
                    </TabsTrigger>
                    
                  </TabsList>

                  {/* Services Tab */}
                  <TabsContent value="services" className="space-y-4 mt-6">
                    <div className="flex flex-col lg:flex-row gap-4 mb-6">
                      <div className="flex-1">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                          <Input
                            placeholder="البحث في الخدمات..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 border-[#0ea5e9]/20 focus:border-[#0ea5e9] focus:ring-[#0ea5e9]/20"
                          />
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Select
                          value={serviceTypeFilter}
                          onValueChange={setServiceTypeFilter}
                        >
                          <SelectTrigger className="w-40">
                            <SelectValue placeholder="نوع الخدمة" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">جميع الأنواع</SelectItem>
                            <SelectItem value=" "> </SelectItem>
                            <SelectItem value="صيانة">صيانة</SelectItem>
                            <SelectItem value="تجميل">تجميل</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button
                                                  onClick={() => {
                          setActiveTab("add");
                        }}
                          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 border-0 gap-2"
                        >
                          <Plus className="h-4 w-4" />
                          إضافة خدمة جديدة
                        </Button>
                      </div>
                    </div>

                  <div className="overflow-hidden rounded-xl border border-[#0ea5e9]/20 shadow-lg bg-white">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gradient-to-r from-[#1e3a8a]/5 via-[#2563eb]/5 to-[#0ea5e9]/5 border-b border-[#0ea5e9]/20">
                          <tr>
                            <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                              الكود
                            </th>
                            <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                              المنتج
                            </th>
                            <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                              النوع
                            </th>
                            <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                              السعر
                            </th>
                            <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                              المدة
                            </th>
                            <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                              الحالة
                            </th>
                            <th className="text-center py-6 px-6 font-bold text-[#1e3a8a]">
                              الإجراءات
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredServices.map((item, index) => (
                            <tr
                              key={item.id}
                              className={`border-b border-gray-100 hover:bg-gradient-to-r hover:from-[#0ea5e9]/5 hover:to-[#2563eb]/5 transition-all duration-300 hover:shadow-md ${
                                index % 2 === 0
                                  ? "bg-white"
                                  : "bg-gradient-to-r from-slate-50/50 to-blue-50/30"
                              }`}
                            >
                              <td className="py-6 px-6">
                                <span className="font-mono text-sm bg-gradient-to-r from-[#1e3a8a] to-[#0ea5e9] text-white px-3 py-2 rounded-lg shadow-sm font-medium">
                                  {item.code}
                                </span>
                              </td>
                              <td className="py-6 px-6">
                                <div className="flex items-center gap-4">
                                  <div className="relative w-16 h-16 bg-gradient-to-br from-[#1e3a8a] via-[#2563eb] to-[#0ea5e9] rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden shadow-lg group">
                                    {item.image ? (
                                      <img
                                        src={item.image}
                                        alt={item.nameAr}
                                        className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-110"
                                      />
                                    ) : (
                                      getServiceIcon(item)
                                    )}
                                  </div>
                                  <div className="flex-1">
                                    <div className="font-bold text-gray-900 text-lg mb-1">
                                      {item.nameAr}
                                    </div>
                                    <div className="text-sm text-gray-500 font-medium">
                                      {item.nameEn}
                                    </div>
                                    {item.description && (
                                      <div className="text-xs text-gray-400 mt-1 line-clamp-2">
                                        {item.description}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </td>
                              <td className="py-6 px-6">
                                <Badge
                                  variant="outline"
                                  className="bg-purple-100 text-purple-800 border-purple-200 border-2 font-medium px-3 py-1 shadow-sm"
                                >
                                  {item.type}
                                </Badge>
                              </td>
                              <td className="py-6 px-6">
                                <div className="flex flex-col items-end">
                                  <span className="text-xl font-bold text-[#0ea5e9]">
                                    {item.price != null
                                      ? item.price.toLocaleString()
                                      : "غير محدد"}
                                  </span>
                                  <span className="text-sm text-gray-500 font-medium">
                                    جنيه
                                  </span>
                                </div>
                              </td>
                              <td className="py-6 px-6">
                                <div className="flex flex-col items-end">
                                  <span className="font-bold text-lg text-gray-700">
                                    {item.duration || item.quantity || "غير محدد"}
                                  </span>
                                  <span className="text-sm text-gray-500 font-medium">
                                    {item.durationUnit || item.unit || "دقيقة"}
                                  </span>
                                </div>
                              </td>
                              <td className="py-6 px-6">
                                <Badge
                                  variant="outline"
                                  className={`${getStatusColor(
                                    item.status
                                  )} border-2 font-bold px-3 py-1 shadow-sm`}
                                >
                                  {item.status}
                                </Badge>
                              </td>
                              <td className="py-6 px-6">
                                <div className="flex items-center justify-center gap-2">
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleEdit(item)}
                                    className="h-10 w-10 p-0 text-[#0ea5e9] hover:text-[#1e3a8a] hover:bg-gradient-to-r hover:from-[#0ea5e9]/10 hover:to-[#1e3a8a]/10 transition-all duration-300 rounded-lg"
                                    title="تعديل"
                                  >
                                    <Edit className="h-5 w-5" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleViewDetails(item)}
                                    className="h-10 w-10 p-0 text-[#2563eb] hover:text-[#1e3a8a] hover:bg-gradient-to-r hover:from-[#2563eb]/10 hover:to-[#1e3a8a]/10 transition-all duration-300 rounded-lg"
                                    title="عرض التفاصيل"
                                  >
                                    <Eye className="h-5 w-5" />
                                  </Button>
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <Button
                                        size="sm"
                                        variant="ghost"
                                        className="h-10 w-10 p-0 text-gray-600 hover:text-[#1e3a8a] hover:bg-gradient-to-r hover:from-gray-500/10 hover:to-[#1e3a8a]/10 transition-all duration-300 rounded-lg"
                                        title="المزيد"
                                      >
                                        <MoreVertical className="h-5 w-5" />
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="bg-white border border-gray-200 shadow-xl rounded-lg z-50">
                                      <DropdownMenuItem
                                        onClick={() => handleDuplicate(item)}
                                        className="hover:bg-blue-50"
                                      >
                                        <ArrowRightLeft className="h-4 w-4 mr-2" />
                                        نسخ المنتج
                                      </DropdownMenuItem>
                                      <DropdownMenuItem
                                        onClick={() =>
                                          handlePrintReport(item)
                                        }
                                        className="hover:bg-green-50"
                                      >
                                        <FileText className="h-4 w-4 mr-2" />
                                        طباعة تقرير
                                      </DropdownMenuItem>
                                      <DropdownMenuItem
                                        onClick={() =>
                                          handleActivityLog(item)
                                        }
                                        className="hover:bg-purple-50"
                                      >
                                        <Activity className="h-4 w-4 mr-2" />
                                        سجل الحركات
                                      </DropdownMenuItem>
                                      <DropdownMenuItem
                                        onClick={() =>
                                          handleAdvancedSettings(item)
                                        }
                                        className="hover:bg-orange-50"
                                      >
                                        <Settings className="h-4 w-4 mr-2" />
                                        إعدادات متقدمة
                                      </DropdownMenuItem>
                                      <DropdownMenuItem
                                        onClick={() => handleDelete(item)}
                                        className="text-red-600 hover:bg-red-50"
                                      >
                                        <Trash2 className="h-4 w-4 mr-2" />
                                        حذف المنتج
                                      </DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {filteredServices.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <Car className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-600 mb-4">
                        لا توجد خدمات لعرضها
                      </p>
                      <p className="text-sm text-gray-500">
                        {items.length === 0 ? "لا توجد بيانات متاحة حالياً" : "قم بإضافة خدمة جديدة أو تعديل الفلاتر"}
                      </p>
                    </div>
                  )}
              </TabsContent>

              {/* Products Tab */}
              <TabsContent value="products" className="space-y-4 mt-6">
                <div className="flex flex-col lg:flex-row gap-4 mb-6">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="البحث في المنتجات..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border-[#0ea5e9]/20 focus:border-[#0ea5e9] focus:ring-[#0ea5e9]/20"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Select
                      value={typeFilter}
                      onValueChange={setTypeFilter}
                    >
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="نوع المنتج" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">جميع الأنواع</SelectItem>
                        <SelectItem value="منتج">منتج</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select
                      value={branchFilter}
                      onValueChange={setBranchFilter}
                    >
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="الفرع" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">جميع الفروع</SelectItem>
                        {branches.map((branch) => (
                          <SelectItem
                            key={branch.value}
                            value={branch.value}
                          >
                            {branch.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button
                      onClick={() => {
                        setActiveTab("add");
                      }}
                      className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 border-0 gap-2"
                    >
                      <Plus className="h-4 w-4" />
                      إضافة منتج جديد
                    </Button>
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-[#0ea5e9]/20 shadow-lg bg-white">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-[#1e3a8a]/5 via-[#2563eb]/5 to-[#0ea5e9]/5 border-b border-[#0ea5e9]/20">
                        <tr>
                          <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                            الكود
                          </th>
                          <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                            المنتج
                          </th>
                          <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                            النوع
                          </th>
                          <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                            السعر
                          </th>
                          <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                            الكمية
                          </th>
                          <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                            الحالة
                          </th>
                          <th className="text-center py-6 px-6 font-bold text-[#1e3a8a]">
                            الإجراءات
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProducts.filter(item => item.type === "منتج").map((item, index) => (
                          <tr
                            key={item.id}
                            className={`border-b border-gray-100 hover:bg-gradient-to-r hover:from-[#0ea5e9]/5 hover:to-[#2563eb]/5 transition-all duration-300 hover:shadow-md ${
                              index % 2 === 0
                                ? "bg-white"
                                : "bg-gradient-to-r from-slate-50/50 to-blue-50/30"
                            }`}
                          >
                            <td className="py-6 px-6">
                              <span className="font-mono text-sm bg-gradient-to-r from-[#1e3a8a] to-[#0ea5e9] text-white px-3 py-2 rounded-lg shadow-sm font-medium">
                                {item.code}
                              </span>
                            </td>
                            <td className="py-6 px-6">
                              <div className="flex items-center gap-4">
                                <div className="relative w-16 h-16 bg-gradient-to-br from-[#1e3a8a] via-[#2563eb] to-[#0ea5e9] rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden shadow-lg group">
                                  {item.image ? (
                                    <img
                                      src={getImageUrl(item.image) || '/placeholder.svg'}
                                      alt={item.nameAr}
                                      className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-110"
                                      onError={(e) => {
                                        const parent = e.currentTarget.parentElement;
                                        if (parent) {
                                          e.currentTarget.style.display = 'none';
                                        }
                                      }}
                                    />
                                  ) : (
                                    getServiceIcon(item)
                                  )}
                                </div>
                                <div className="flex-1">
                                  <div className="font-bold text-gray-900 text-lg mb-1">
                                    {item.nameAr}
                                  </div>
                                  <div className="text-sm text-gray-500 font-medium">
                                    {item.nameEn}
                                  </div>
                                  {item.description && (
                                    <div className="text-xs text-gray-400 mt-1 line-clamp-2">
                                      {item.description}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="py-6 px-6">
                              <Badge
                                variant="outline"
                                className="bg-green-100 text-green-800 border-green-200 border-2 font-medium px-3 py-1 shadow-sm"
                              >
                                {item.type}
                              </Badge>
                            </td>
                            <td className="py-6 px-6">
                              <div className="flex flex-col items-end">
                                <span className="text-xl font-bold text-[#0ea5e9]">
                                  {item.price != null
                                    ? item.price.toLocaleString()
                                    : "غير محدد"}
                                </span>
                                <span className="text-sm text-gray-500 font-medium">
                                  جنيه
                                </span>
                              </div>
                            </td>
                            <td className="py-6 px-6">
                              <div className="flex flex-col items-end">
                                <span className="font-bold text-lg text-gray-700">
                                  {item.quantity?.toLocaleString() || 0}
                                </span>
                                <span className="text-sm text-gray-500 font-medium">
                                  {item.unit}
                                </span>
                              </div>
                            </td>
                            <td className="py-6 px-6">
                              <Badge
                                variant="outline"
                                className={`${getStatusColor(
                                  item.status
                                )} border-2 font-bold px-3 py-1 shadow-sm`}
                              >
                                {item.status}
                              </Badge>
                            </td>
                            <td className="py-6 px-6">
                              <div className="flex items-center justify-center gap-2">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleEdit(item)}
                                  className="h-10 w-10 p-0 text-[#0ea5e9] hover:text-[#1e3a8a] hover:bg-gradient-to-r hover:from-[#0ea5e9]/10 hover:to-[#1e3a8a]/10 transition-all duration-300 rounded-lg"
                                  title="تعديل"
                                >
                                  <Edit className="h-5 w-5" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleViewDetails(item)}
                                  className="h-10 w-10 p-0 text-green-600 hover:text-green-700 hover:bg-gradient-to-r hover:from-green-500/10 hover:to-green-600/10 transition-all duration-300 rounded-lg"
                                  title="عرض"
                                >
                                  <Eye className="h-5 w-5" />
                                </Button>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      className="h-10 w-10 p-0 text-gray-600 hover:text-gray-700 hover:bg-gradient-to-r hover:from-gray-500/10 hover:to-gray-600/10 transition-all duration-300 rounded-lg"
                                      title="المزيد"
                                    >
                                      <MoreVertical className="h-5 w-5" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent className="bg-white border border-gray-200 shadow-xl rounded-lg z-50">
                                    <DropdownMenuItem
                                      onClick={() => handleDuplicate(item)}
                                      className="hover:bg-green-50"
                                    >
                                      <ArrowRightLeft className="h-4 w-4 mr-2" />
                                      نسخ المنتج
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onClick={() =>
                                        handlePrintReport(item)
                                      }
                                      className="hover:bg-green-50"
                                    >
                                      <FileText className="h-4 w-4 mr-2" />
                                      طباعة تقرير
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onClick={() =>
                                        handleActivityLog(item)
                                      }
                                      className="hover:bg-purple-50"
                                    >
                                      <Activity className="h-4 w-4 mr-2" />
                                      سجل الحركات
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onClick={() =>
                                        handleAdvancedSettings(item)
                                      }
                                      className="hover:bg-orange-50"
                                    >
                                      <Settings className="h-4 w-4 mr-2" />
                                      إعدادات متقدمة
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onClick={() => handleDelete(item)}
                                      className="text-red-600 hover:bg-red-50"
                                    >
                                      <Trash2 className="h-4 w-4 mr-2" />
                                      حذف المنتج
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {filteredProducts.filter(item => item.type === "منتج").length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Package className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600 mb-4">
                      لا توجد منتجات لعرضها
                    </p>
                    <p className="text-sm text-gray-500">
                      {items.length === 0 ? "لا توجد بيانات متاحة حالياً" : "قم بإضافة منتج جديد أو تعديل الفلاتر"}
                    </p>
                  </div>
                )}
              </TabsContent>

              {/* Consumables Tab */}
              <TabsContent value="consumables" className="space-y-4 mt-6">
                <div className="flex flex-col lg:flex-row gap-4 mb-6">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="البحث في المستهلكات..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border-[#0ea5e9]/20 focus:border-[#0ea5e9] focus:ring-[#0ea5e9]/20"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                                              onClick={() => {
                          setActiveTab("add");
                        }}
                      className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 border-0 gap-2"
                    >
                      <Plus className="h-4 w-4" />
                      إضافة مستهلك جديد
                    </Button>
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-[#0ea5e9]/20 shadow-lg bg-white">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-[#1e3a8a]/5 via-[#2563eb]/5 to-[#0ea5e9]/5 border-b border-[#0ea5e9]/20">
                        <tr>
                          <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                            الكود
                          </th>
                          <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                            المستهلك
                          </th>
                          <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                            النوع
                          </th>
                          <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                            السعر
                          </th>
                          <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                            الكمية
                          </th>
                          <th className="text-right py-6 px-6 font-bold text-[#1e3a8a]">
                            الحالة
                          </th>
                          <th className="text-center py-6 px-6 font-bold text-[#1e3a8a]">
                            الإجراءات
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredConsumables.map((item, index) => (
                          <tr
                            key={item.id}
                            className={`border-b border-gray-100 hover:bg-gradient-to-r hover:from-[#0ea5e9]/5 hover:to-[#2563eb]/5 transition-all duration-300 hover:shadow-md ${
                              index % 2 === 0
                                ? "bg-white"
                                : "bg-gradient-to-r from-slate-50/50 to-blue-50/30"
                            }`}
                          >
                            <td className="py-6 px-6">
                              <span className="font-mono text-sm bg-gradient-to-r from-[#1e3a8a] to-[#0ea5e9] text-white px-3 py-2 rounded-lg shadow-sm font-medium">
                                {item.code}
                              </span>
                            </td>
                            <td className="py-6 px-6">
                              <div className="flex items-center gap-4">
                                <div className="relative w-16 h-16 bg-gradient-to-br from-[#1e3a8a] via-[#2563eb] to-[#0ea5e9] rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden shadow-lg group">
                                  {item.image ? (
                                    <img
                                      src={getImageUrl(item.image) || '/placeholder.svg'}
                                      alt={item.nameAr}
                                      className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-110"
                                      onError={(e) => {
                                        const parent = e.currentTarget.parentElement;
                                        if (parent) {
                                          e.currentTarget.style.display = 'none';
                                        }
                                      }}
                                    />
                                  ) : (
                                    getServiceIcon(item)
                                  )}
                                </div>
                                <div className="flex-1">
                                  <div className="font-bold text-gray-900 text-lg mb-1">
                                    {item.nameAr}
                                  </div>
                                  <div className="text-sm text-gray-500 font-medium">
                                    {item.nameEn}
                                  </div>
                                  {item.description && (
                                    <div className="text-xs text-gray-400 mt-1 line-clamp-2">
                                      {item.description}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="py-6 px-6">
                              <Badge
                                variant="outline"
                                className="bg-purple-100 text-purple-800 border-purple-200 border-2 font-medium px-3 py-1 shadow-sm"
                              >
                                {item.type}
                              </Badge>
                            </td>
                            <td className="py-6 px-6">
                              <div className="flex flex-col items-end">
                                <span className="text-xl font-bold text-[#0ea5e9]">
                                  {item.price != null
                                    ? item.price.toLocaleString()
                                    : "غير محدد"}
                                </span>
                                <span className="text-sm text-gray-500 font-medium">
                                  جنيه
                                </span>
                              </div>
                            </td>
                            <td className="py-6 px-6">
                              <div className="flex flex-col items-end">
                                <span className="font-bold text-lg text-gray-700">
                                  {item.quantity?.toLocaleString() || 0}
                                </span>
                                <span className="text-sm text-gray-500 font-medium">
                                  {item.unit}
                                </span>
                              </div>
                            </td>
                            <td className="py-6 px-6">
                              <Badge
                                variant="outline"
                                className={`${getStatusColor(
                                  item.status
                                )} border-2 font-bold px-3 py-1 shadow-sm`}
                              >
                                {item.status}
                              </Badge>
                            </td>
                            <td className="py-6 px-6">
                              <div className="flex items-center justify-center gap-2">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleEdit(item)}
                                  className="h-10 w-10 p-0 text-[#0ea5e9] hover:text-[#1e3a8a] hover:bg-gradient-to-r hover:from-[#0ea5e9]/10 hover:to-[#1e3a8a]/10 transition-all duration-300 rounded-lg"
                                  title="تعديل"
                                >
                                  <Edit className="h-5 w-5" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleViewDetails(item)}
                                  className="h-10 w-10 p-0 text-green-600 hover:text-green-700 hover:bg-gradient-to-r hover:from-green-500/10 hover:to-green-600/10 transition-all duration-300 rounded-lg"
                                  title="عرض"
                                >
                                  <Eye className="h-5 w-5" />
                                </Button>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      className="h-10 w-10 p-0 text-gray-600 hover:text-gray-700 hover:bg-gradient-to-r hover:from-gray-500/10 hover:to-gray-600/10 transition-all duration-300 rounded-lg"
                                      title="المزيد"
                                    >
                                      <MoreVertical className="h-5 w-5" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent className="bg-white border border-gray-200 shadow-xl rounded-lg z-50">
                                    <DropdownMenuItem
                                      onClick={() => handleDuplicate(item)}
                                      className="hover:bg-purple-50"
                                    >
                                      <ArrowRightLeft className="h-4 w-4 mr-2" />
                                      نسخ المستهلك
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onClick={() =>
                                        handlePrintReport(item)
                                      }
                                      className="hover:bg-purple-50"
                                    >
                                      <FileText className="h-4 w-4 mr-2" />
                                      طباعة تقرير
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onClick={() =>
                                        handleActivityLog(item)
                                      }
                                      className="hover:bg-purple-50"
                                    >
                                      <Activity className="h-4 w-4 mr-2" />
                                      سجل الحركات
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onClick={() =>
                                        handleAdvancedSettings(item)
                                      }
                                      className="hover:bg-orange-50"
                                    >
                                      <Settings className="h-4 w-4 mr-2" />
                                      إعدادات متقدمة
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onClick={() => handleDelete(item)}
                                      className="text-red-600 hover:bg-red-50"
                                    >
                                      <Trash2 className="h-4 w-4 mr-2" />
                                      حذف المستهلك
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {filteredConsumables.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Droplets className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600 mb-4">
                      لا توجد مستهلكات لعرضها
                    </p>
                    <p className="text-sm text-gray-500">
                      {items.length === 0 ? "لا توجد بيانات متاحة حالياً" : "قم بإضافة مستهلك جديد أو تعديل الفلاتر"}
                    </p>
                  </div>
                )}
              </TabsContent>

             
            </Tabs>
              </CardContent>
            </Card>
            )}
          </TabsContent>

          {/* Add Item Tab */}
          <TabsContent value="add" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  إضافة صنف جديد
                </CardTitle>
                <CardDescription>
                  اختر نوع الصنف المراد إضافته
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!showAddForm ? (
                  // شاشة اختيار نوع الصنف
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card
                      className="cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 border-2 hover:border-blue-500 group"
                      onClick={() => {
                        setSelectedItemType("خدمة");
                        setShowAddForm(true);
                      }}
                    >
                      <CardContent className="p-6 text-center">
                        <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center group-hover:from-blue-500 group-hover:to-blue-600 transition-all duration-300 shadow-lg">
                          <div className="relative">
                            <Car className="w-10 h-10 text-blue-600 group-hover:text-white transition-colors" />
                            <Sparkles className="w-4 h-4 text-blue-400 group-hover:text-blue-200 absolute -top-1 -right-1" />
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                          خدمات
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          خدمات ال  والصيانة والتجميل
                        </p>
                        <div className="flex justify-center gap-1 mt-3">
                          <Droplets className="w-4 h-4 text-blue-500" />
                          <Wrench className="w-4 h-4 text-blue-500" />
                          <Palette className="w-4 h-4 text-blue-500" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card
                      className="cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 border-2 hover:border-green-500 group"
                      onClick={() => {
                        setSelectedItemType("منتج");
                        setShowAddForm(true);
                      }}
                    >
                      <CardContent className="p-6 text-center">
                        <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center group-hover:from-green-500 group-hover:to-green-600 transition-all duration-300 shadow-lg">
                          <div className="relative">
                            <Package className="w-10 h-10 text-green-600 group-hover:text-white transition-colors" />
                            <Star className="w-4 h-4 text-green-400 group-hover:text-green-200 absolute -top-1 -right-1" />
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-green-600 transition-colors">
                          منتجات
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          منتجات للبيع والتجارة
                        </p>
                        <div className="flex justify-center gap-1 mt-3">
                          <ShoppingCart className="w-4 h-4 text-green-500" />
                          <DollarSign className="w-4 h-4 text-green-500" />
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card
                      className="cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 border-2 hover:border-purple-500 group"
                      onClick={() => {
                        setSelectedItemType("مستهلكات");
                        setShowAddForm(true);
                      }}
                    >
                      <CardContent className="p-6 text-center">
                        <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full flex items-center justify-center group-hover:from-purple-500 group-hover:to-purple-600 transition-all duration-300 shadow-lg">
                          <div className="relative">
                            <Droplets className="w-10 h-10 text-purple-600 group-hover:text-white transition-colors" />
                            <Zap className="w-4 h-4 text-purple-400 group-hover:text-purple-200 absolute -top-1 -right-1" />
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors">
                          مستهلكات
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          مواد مستهلكة ومستلزمات
                        </p>
                        <div className="flex justify-center gap-1 mt-3">
                          <Fuel className="w-4 h-4 text-purple-500" />
                          <RefreshCw className="w-4 h-4 text-purple-500" />
                          <Brush className="w-4 h-4 text-purple-500" />
                        </div>
                      </CardContent>
                    </Card>

                    
                  </div>
                ) : (
                  // نموذج إضافة الصنف فقط (بدون تعديل)
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-4">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setShowAddForm(false);
                          setSelectedItemType("");
                        }}
                      >
                        <ArrowLeft className="w-4 h-4" />
                        العودة لاختيار النوع
                      </Button>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        نوع الصنف المحدد:
                        <Badge variant="secondary">{selectedItemType}</Badge>
                      </div>
                    </div>
                    {/* Form Selection */}
                    {selectedItemType === "خدمة" && (
                      <AddItemForm
                        editingItem={editingItem && editingItem.type === "خدمة" ? editingItem : undefined}
                        onSave={() => {
                          toast({ title: editingItem ? "تم تحديث الخدمة" : "تم حفظ الخدمة" });
                          setSelectedItemType("");
                          setShowAddForm(false);
                          setActiveTab("list");
                          setEditingItem(null);
                        }}
                        onCancel={() => {
                          setSelectedItemType("");
                          setShowAddForm(false);
                          setActiveTab("list");
                          setEditingItem(null);
                        }}
                      />
                    )}

                    {selectedItemType === "منتج" && (
                      <ProductForm
                        editingProduct={editingItem && editingItem.type === "منتج" ? {
                          product_id: editingItem.code,
                          barcode: editingItem.barcode,
                          name_ar: editingItem.nameAr,
                          name_en: editingItem.nameEn,
                          category_id: 1, // سيتم تحديثه من البيانات الحقيقية
                          unit_of_measure: editingItem.unit,
                          status: editingItem.status === "نشط" ? "active" : "inactive",
                          description: editingItem.description,
                          cost_price: editingItem.costPrice || 0,
                          selling_price: editingItem.price,
                          wholesale_price: editingItem.wholesalePrice,
                          image_url: editingItem.image,
                          current_stock: editingItem.quantity,
                          min_stock: editingItem.minStock,
                          max_stock: editingItem.maxStock,
                          reorder_point: editingItem.reorderPoint,
                          applyToAllBranches: editingItem.applyToAllBranches,
                        } : undefined}
                        onSave={() => {
                          toast({ title: editingItem ? "تم تحديث المنتج" : "تم حفظ المنتج" });
                          setSelectedItemType("");
                          setShowAddForm(false);
                          setActiveTab("list");
                          setEditingItem(null);
                        }}
                        onCancel={() => {
                          setSelectedItemType("");
                          setShowAddForm(false);
                          setActiveTab("list");
                          setEditingItem(null);
                        }}
                      />
                    )}

                    {selectedItemType === "مستهلكات" && (
                      <ConsumableForm
                        editingConsumable={editingItem && editingItem.type === "مستهلكات" ? {
                          id: editingItem.id,
                          code: editingItem.code,
                          nameAr: editingItem.nameAr,
                          nameEn: editingItem.nameEn,
                          type: "مستهلكات",
                          categoryId: 1, // سيتم تحديثه من البيانات الحقيقية
                          unitId: 1, // سيتم تحديثه من البيانات الحقيقية
                          consumptionRate: 0,
                          unitCost: editingItem.costPrice || 0,
                          currentStock: editingItem.quantity || 0,
                          minStock: editingItem.minStock || 5,
                          maxStock: editingItem.maxStock || 100,
                          reorderPoint: editingItem.reorderPoint || 10,
                          supplierId: 0,
                          warehouseId: 0,
                          shelfLocation: "",
                          isActive: editingItem.status === "نشط",
                          description: editingItem.description,
                          attachmentImage: editingItem.image,
                          branchId: 0,
                        } : undefined}
                        onSave={() => {
                          toast({ title: editingItem ? "تم تحديث المادة المستهلكة" : "تم حفظ المادة المستهلكة" });
                          setSelectedItemType("");
                          setShowAddForm(false);
                          setActiveTab("list");
                          setEditingItem(null);
                        }}
                        onCancel={() => {
                          setSelectedItemType("");
                          setShowAddForm(false);
                          setActiveTab("list");
                          setEditingItem(null);
                        }}
                      />
                    )}

                    
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Activity Log Tab */}
          <TabsContent value="activity-log" className="space-y-6">
            <ActivityLogComponent />
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* إجمالي المنتجات */}
              <Card className="group relative border-0 shadow-xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 dark:from-blue-950/30 dark:to-blue-900/30 overflow-hidden cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 opacity-0 group-hover:opacity-15 transition-opacity duration-700"></div>
                <div className="absolute top-3 right-3 w-3 h-3 bg-blue-400/70 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                <div className="absolute bottom-2 left-2 w-2 h-2 bg-blue-300/50 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-1200"></div>

                <CardContent className="p-8 relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-sm group-hover:scale-125 group-hover:rotate-12 transition-all duration-700 shadow-lg group-hover:shadow-xl">
                      <Package className="h-8 w-8 text-blue-600 group-hover:animate-bounce" />
                    </div>
                    <div className="text-left">
                      <p className="text-4xl font-black text-blue-600 group-hover:scale-125 transition-transform duration-500 mb-1">
                        {items.filter((i) => i.type === "منتج").length}
                      </p>
                      <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-blue-700/90 group-hover:text-blue-800 transition-colors duration-300">
                    إجمالي المنتجات
                  </p>
                  <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-center rounded-t-lg"></div>
                </CardContent>
              </Card>

              {/* المنتجات النشطة */}
              <Card className="group relative border-0 shadow-xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 bg-gradient-to-br from-emerald-50 via-emerald-100 to-emerald-200 dark:from-emerald-950/30 dark:to-emerald-900/30 overflow-hidden cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-700 opacity-0 group-hover:opacity-15 transition-opacity duration-700"></div>
                <div className="absolute top-3 right-3 w-3 h-3 bg-emerald-400/70 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

                <CardContent className="p-8 relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-sm group-hover:scale-125 group-hover:rotate-12 transition-all duration-700 shadow-lg group-hover:shadow-xl">
                      <CheckCircle className="h-8 w-8 text-emerald-600 group-hover:animate-bounce" />
                    </div>
                    <div className="text-left">
                      <p className="text-4xl font-black text-emerald-600 group-hover:scale-125 transition-transform duration-500 mb-1">
                        {items.filter((i) => i.type === "منتج" && i.status === "نشط").length}
                      </p>
                      <div className="w-12 h-1 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full"></div>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-emerald-700/90 group-hover:text-emerald-800 transition-colors duration-300">
                    المنتجات النشطة
                  </p>
                  <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-emerald-500 via-emerald-600 to-emerald-700 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-center rounded-t-lg"></div>
                </CardContent>
              </Card>

              {/* إجمالي القيمة */}
              <Card className="group relative border-0 shadow-xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 bg-gradient-to-br from-amber-50 via-amber-100 to-amber-200 dark:from-amber-950/30 dark:to-amber-900/30 overflow-hidden cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 opacity-0 group-hover:opacity-15 transition-opacity duration-700"></div>
                <div className="absolute top-3 right-3 w-3 h-3 bg-amber-400/70 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

                <CardContent className="p-8 relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-sm group-hover:scale-125 group-hover:rotate-12 transition-all duration-700 shadow-lg group-hover:shadow-xl">
                      <DollarSign className="h-8 w-8 text-amber-600 group-hover:animate-bounce" />
                    </div>
                    <div className="text-left">
                      <p className="text-3xl font-black text-amber-600 group-hover:scale-125 transition-transform duration-500 mb-1">
                        {items
                          .filter((i) => i.type === "منتج")
                          .reduce((total, item) => total + (item.price || 0), 0)
                          .toLocaleString()}
                      </p>
                      <div className="w-12 h-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"></div>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-amber-700/90 group-hover:text-amber-800 transition-colors duration-300">
                    إجمالي قيمة المنتجات (جنيه)
                  </p>
                  <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-center rounded-t-lg"></div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Categories Tab */}

        {/* View Details Dialog */}
        <Dialog
          open={isDetailsDialogOpen}
          onOpenChange={setIsDetailsDialogOpen}
        >
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                تفاصيل الصنف
              </DialogTitle>
            </DialogHeader>

            {viewingItem && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-sm font-medium text-gray-600">
                      الاسم العربي
                    </Label>
                    <p className="font-medium text-lg">{viewingItem.nameAr}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">
                      الاسم الإنجليزي
                    </Label>
                    <p className="text-gray-700">{viewingItem.nameEn}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">
                      الكود
                    </Label>
                    <p className="font-mono text-sm">{viewingItem.code}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">
                      السعر
                    </Label>
                    <p className="font-bold text-xl text-green-600">
                      {viewingItem.price} جنيه
                    </p>
                  </div>
                </div>

                {viewingItem.description && (
                  <div>
                    <Label className="text-sm font-medium text-gray-600">
                      الوصف
                    </Label>
                    <p className="text-gray-700 mt-1">
                      {viewingItem.description}
                    </p>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Activity Log Dialog */}
        <Dialog
          open={isActivityLogDialogOpen}
          onOpenChange={setIsActivityLogDialogOpen}
        >
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                سجل الحركات - {selectedItemForLog?.nameAr}
              </DialogTitle>
            </DialogHeader>

            {selectedItemForLog && (
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="font-medium">كود الصنف:</span>{" "}
                      {selectedItemForLog.code}
                    </div>
                    <div>
                      <span className="font-medium">اسم الصنف:</span>{" "}
                      {selectedItemForLog.nameAr}
                    </div>
                    <div>
                      <span className="font-medium">إجمالي المبيعات:</span>{" "}
                      0 جنيه
                    </div>
                  </div>
                </div>

                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {[
                    {
                      orderId: "لا توجد بيانات",
                      customerName: "لا توجد بيانات",
                      customerPhone: "لا توجد بيانات",
                      plateNumber: "لا توجد بيانات",
                      amount: 0,
                      paymentMethod: "لا توجد بيانات",
                      technician: "لا توجد بيانات",
                      branch: "لا توجد بيانات",
                      date: "لا توجد بيانات",
                      time: "لا توجد بيانات",
                      status: "لا توجد بيانات",
                    }
                  ].map((transaction, index) => (
                    <div
                      key={index}
                      className="border rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="font-bold text-lg text-gray-900">
                              #{transaction.orderId}
                            </div>
                            <div className="text-sm text-gray-500">
                              {transaction.date} - {transaction.time}
                            </div>
                          </div>
                          <div className="text-left">
                            <div className="text-2xl font-bold text-green-600">
                              {transaction.amount} جنيه
                            </div>
                            <div className="text-sm text-gray-500">
                              {transaction.paymentMethod}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="font-medium text-gray-600">
                              العميل:
                            </span>
                            <div className="text-gray-900">
                              {transaction.customerName}
                            </div>
                            <div className="text-gray-500">
                              {transaction.customerPhone}
                            </div>
                          </div>

                          <div>
                            <span className="font-medium text-gray-600">
                              المشروب:
                            </span>
                            <div className="text-gray-900 font-mono">
                              {transaction.plateNumber}
                            </div>
                            <span className="font-medium text-gray-600">
                              الفني:
                            </span>
                            <div className="text-gray-900">
                              {transaction.technician}
                            </div>
                          </div>

                          <div>
                            <span className="font-medium text-gray-600">
                              الفرع:
                            </span>
                            <div className="text-gray-900">
                              {transaction.branch}
                            </div>
                            <div className="mt-1">
                              <span
                                className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  transaction.status === "مكتملة"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-yellow-100 text-yellow-800"
                                }`}
                              >
                                {transaction.status}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">0</div>
                      <div className="text-sm text-gray-600">
                        إجمالي العمليات
                      </div>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        0 جنيه
                      </div>
                      <div className="text-sm text-gray-600">إجمالي القيمة</div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        0 جنيه
                      </div>
                      <div className="text-sm text-gray-600">متوسط القيمة</div>
                    </div>
                    <div className="bg-orange-50 p-3 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        0
                      </div>
                      <div className="text-sm text-gray-600">عدد الأيام</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-red-600">
                <Trash2 className="h-5 w-5" />
                تأكيد حذف الصنف
              </DialogTitle>
              <DialogDescription>
                هل أنت متأكد من حذف هذا الصنف؟ لا يمكن التراجع عن هذا الإجراء.
              </DialogDescription>
            </DialogHeader>

            <div className="flex gap-3 justify-end">
              <Button
                variant="outline"
                onClick={() => setIsDeleteDialogOpen(false)}
              >
                إلغاء
              </Button>
              <Button variant="destructive" onClick={confirmDelete}>
                <Trash2 className="h-4 w-4 mr-2" />
                حذف الصنف
              </Button>
            </div>
          </DialogContent>
        </Dialog>
    </Tabs>
    </div>
    </div>
  );
}

export default Items;
