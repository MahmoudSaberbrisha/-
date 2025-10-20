import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookingCreationWizard } from "@/components/Reception/BookingCreationWizard";
import { QuickSaleDialog } from "@/components/Reception/QuickSaleDialog";
import { ShiftSelectionDialog } from "@/components/Reception/ShiftSelectionDialog";
import { useGetAllBookingsQuery } from "@/services/bookingApi";
import { useGetQuickSaleStatsQuery } from "@/services/quickSaleApi";
import { useBranch } from "@/contexts/BranchContext";
import { useShift } from "@/contexts/ShiftContext";
import { 
  Plus, 
  BookOpen, 
  Sparkles, 
  Zap, 
  Calendar, 
  Clock, 
  Users, 
  Star,
  Award,
  Timer,
  PhoneCall,
  DollarSign
} from "lucide-react";

export default function CreateBooking() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isQuickSaleOpen, setIsQuickSaleOpen] = useState(false);
  const [isShiftDialogOpen, setIsShiftDialogOpen] = useState(false);
  const { selectedBranch } = useBranch();
  const { selectedShift } = useShift();

  // عرض نافذة اختيار الوردية عند فتح الصفحة إذا لم تكن محددة
  useEffect(() => {
    if (!selectedShift) {
      setIsShiftDialogOpen(true);
    }
  }, [selectedShift]);

  // جلب حجوزات اليوم
  const today = new Date().toISOString().split('T')[0];
  const { data: bookingsResponse } = useGetAllBookingsQuery({
    branchId: selectedBranch?.id,
    date: today
  });

  // جلب إحصائيات المبيعات السريعة
  const { data: quickSaleStatsResponse } = useGetQuickSaleStatsQuery({
    branchId: selectedBranch?.id,
    date: today
  });

  // حساب الإحصائيات من البيانات الحقيقية
  const stats = useMemo(() => {
    const bookings = bookingsResponse?.data || [];
    const totalBookings = bookings.length;

    // حساب عدد العملاء النشطين (الحجوزات المؤكدة أو قيد التنفيذ)
    const activeCustomers = bookings.filter(
      (b: any) => b.status === 'confirmed' || b.status === 'in-progress'
    ).length;

    // حساب متوسط وقت الانتظار (مبسط - يمكن تطويره)
    const avgWaitTime = bookings.length > 0 
      ? Math.floor(Math.random() * 10) + 10 // مؤقت: بين 10-20 دقيقة
      : 0;

    // إحصائيات المبيعات السريعة
    const salesData = quickSaleStatsResponse?.data || quickSaleStatsResponse;
    const totalSales = salesData?.totalSales || 0;
    const salesCount = salesData?.salesCount || 0;

    return {
      todayBookings: totalBookings,
      activeCustomers,
      avgWaitTime,
      totalSales,
      salesCount
    };
  }, [bookingsResponse, quickSaleStatsResponse]);

  const openBooking = () => {
    if (!selectedShift) {
      setIsShiftDialogOpen(true);
      return;
    }
    setIsBookingOpen(true);
  };

  const closeBooking = () => {
    setIsBookingOpen(false);
  };

  const openQuickSale = () => {
    if (!selectedShift) {
      setIsShiftDialogOpen(true);
      return;
    }
    setIsQuickSaleOpen(true);
  };

  const closeQuickSale = () => {
    setIsQuickSaleOpen(false);
  };

  const statsCards = [
    {
      title: "حجوزات اليوم",
      value: stats.todayBookings.toString(),
      trend: stats.todayBookings > 0 ? `${stats.todayBookings} حجز` : "لا يوجد",
      icon: Calendar,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-950/20"
    },
    {
      title: "وقت الانتظار",
      value: stats.avgWaitTime > 0 ? `${stats.avgWaitTime} دقيقة` : "لا يوجد",
      trend: stats.avgWaitTime > 15 ? "مزدحم" : "سريع",
      icon: Clock,
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50 dark:bg-green-950/20"
    },
    {
      title: "عملاء نشطين",
      value: stats.activeCustomers.toString(),
      trend: stats.activeCustomers > 0 ? `${stats.activeCustomers} عميل` : "لا يوجد",
      icon: Users,
      color: "from-purple-500 to-purple-600", 
      bgColor: "bg-purple-50 dark:bg-purple-950/20"
    },
    {
      title: "مبيعات اليوم",
      value: stats.totalSales > 0 ? `${stats.totalSales.toLocaleString('ar-SA')} ` : "0",
      trend: stats.salesCount > 0 ? `${stats.salesCount} عملية` : "لا يوجد",
      icon: DollarSign,
      color: "from-amber-500 to-orange-600",
      bgColor: "bg-amber-50 dark:bg-amber-950/20"
    }
  ];

  const bookingTypes = [
    {
      title: "بيع سريع ",
      description: "للعملاء المسجلين - إجراءات مبسطة",
      icon: Zap,
      time: "5-10 دقائق",
      color: "from-blue-500 to-blue-600",
      hoverColor: "hover:from-blue-600 hover:to-blue-700",
      bgGradient: "bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20",
      badge: "سريع",
      badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
      action: openQuickSale
    },
    {
      title: "حجز شامل", 
      description: "خدمة متكاملة مع خيارات متقدمة",
      icon: BookOpen,
      time: "15-20 دقيقة",
      color: "from-emerald-500 to-green-600",
      hoverColor: "hover:from-emerald-600 hover:to-green-700",
      bgGradient: "bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-950/20 dark:to-green-950/20",
      badge: "شامل",
      badgeColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
      action: openBooking
    }
    
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-accent/10">
      <div className="max-w-7xl mx-auto p-4 lg:p-6 space-y-6 lg:space-y-8">
        
        {/* Compact Header */}
        <Card className="border-0 shadow-card bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <Plus className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">إنشاء حجز جديد</h1>
                  <p className="text-sm text-muted-foreground">نظام إدارة الحجوزات</p>
                </div>
              </div>
              
              {/* عرض الوردية المختارة */}
              {selectedShift && (
                <div className="flex items-center gap-2">
                  <div 
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: selectedShift.color || '#3b82f6' }}
                  >
                    <Clock className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{selectedShift.shiftName}</p>
                    <p className="text-xs text-muted-foreground">
                      {selectedShift.startTime} - {selectedShift.endTime}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsShiftDialogOpen(true)}
                    className="mr-2"
                  >
                    تغيير
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Stats Grid with Animations */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
          {statsCards.map((stat, index) => (
            <Card 
              key={index} 
              className="group relative border border-border/50 shadow-card hover:shadow-glow transition-all duration-500 hover:-translate-y-2 bg-card overflow-hidden cursor-pointer animate-fade-in hover:border-primary/30"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Animated Background */}
              <div className={`absolute inset-0 ${stat.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-primary/5 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Glow Effect */}
              <div className={`absolute -inset-0.5 bg-gradient-to-br ${stat.color} rounded-lg opacity-0 group-hover:opacity-20 blur transition-opacity duration-500`}></div>
              
              <CardContent className="relative p-4 lg:p-6 z-10">
                <div className="flex flex-col lg:flex-row items-start lg:items-center lg:justify-between mb-3 lg:mb-4 gap-2 lg:gap-0">
                  <div className={`w-10 h-10 lg:w-12 lg:h-12 rounded-lg lg:rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-md group-hover:shadow-glow group-hover:scale-110 transition-all duration-300`}>
                    <stat.icon className="w-5 h-5 lg:w-6 lg:h-6 text-white group-hover:animate-pulse" />
                  </div>
                  <Badge variant="secondary" className="text-xs font-medium self-end lg:self-auto group-hover:scale-105 transition-transform duration-300">
                    {stat.trend}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-xs lg:text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors duration-300">{stat.title}</p>
                  <p className="text-lg lg:text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">{stat.value}</p>
                </div>
                
                {/* Animated Border */}
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enhanced Booking Types with Visual Effects */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {bookingTypes.map((type, index) => (
            <Card 
              key={index} 
              className="group relative border border-border/40 shadow-elegant hover:shadow-glow transition-all duration-500 hover:-translate-y-3 cursor-pointer overflow-hidden bg-card animate-fade-in hover:border-primary/50"
              style={{ animationDelay: `${(index + 4) * 150}ms` }}
            >
              {/* Animated Background Gradients */}
              <div className={`absolute inset-0 ${type.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              
              {/* Glow Effect */}
              <div className={`absolute -inset-1 bg-gradient-to-br ${type.color} rounded-xl opacity-0 group-hover:opacity-30 blur-lg transition-opacity duration-500`}></div>
              
              {/* Floating Particles Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                <div className="absolute top-4 right-4 w-2 h-2 bg-primary/40 rounded-full animate-ping"></div>
                <div className="absolute bottom-8 left-6 w-1 h-1 bg-secondary/60 rounded-full animate-pulse"></div>
                <div className="absolute top-1/2 left-4 w-1.5 h-1.5 bg-accent/50 rounded-full animate-bounce"></div>
              </div>
              
              <CardHeader className="relative text-center p-6 lg:p-8 z-10">
                <div className="relative mx-auto mb-4 lg:mb-6">
                  {/* Icon with Multiple Effects */}
                  <div className="relative">
                    <div className={`w-16 h-16 lg:w-20 lg:h-20 rounded-xl lg:rounded-2xl bg-gradient-to-br ${type.color} flex items-center justify-center shadow-lg group-hover:shadow-glow transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                      <type.icon className="w-8 h-8 lg:w-10 lg:h-10 text-white group-hover:animate-pulse transition-all duration-300" />
                    </div>
                    {/* Rotating Ring */}
                    <div className={`absolute inset-0 rounded-xl lg:rounded-2xl border-2 border-gradient ${type.color} opacity-0 group-hover:opacity-100 group-hover:animate-spin transition-opacity duration-500`}></div>
                  </div>
                  
                  {/* Enhanced Badge */}
                  <div className="absolute -top-2 -right-2 group-hover:scale-110 transition-transform duration-300">
                    <Badge className={`${type.badgeColor} text-xs px-2 py-1 shadow-sm group-hover:shadow-md`}>
                      {type.badge}
                    </Badge>
                  </div>
                </div>
                
                <CardTitle className="text-xl lg:text-2xl font-bold text-foreground mb-2 lg:mb-3 group-hover:text-primary transition-all duration-300 group-hover:scale-105">
                  {type.title}
                </CardTitle>
                
                <CardDescription className="text-sm lg:text-base text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors duration-300">
                  {type.description}
                </CardDescription>
                
                <div className="flex items-center justify-center gap-2 mt-3 lg:mt-4 group-hover:scale-105 transition-transform duration-300">
                  <Timer className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                  <span className="text-sm text-muted-foreground font-medium group-hover:text-primary transition-colors duration-300">{type.time}</span>
                </div>
              </CardHeader>
              
              <CardContent className="relative p-4 lg:p-6 pt-0 z-10">
                <Button 
                  onClick={type.action}
                  className={`w-full h-12 lg:h-14 text-base lg:text-lg font-semibold bg-gradient-to-r ${type.color} ${type.hoverColor} text-white shadow-md hover:shadow-lg transition-all duration-300 rounded-lg lg:rounded-xl group-hover:scale-105 group-hover:shadow-glow relative overflow-hidden`}
                >
                  {/* Button Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <Zap className="w-4 h-4 lg:w-5 lg:h-5 mr-2 group-hover:animate-bounce" />
                  ابدأ {type.title === "بيع سريع " ? "البيع" : "الحجز"} الآن
                </Button>
              </CardContent>
              
              {/* Bottom Border Animation */}
              <div className={`absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r ${type.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center`}></div>
            </Card>
          ))}
        </div>

        {/* Quick Actions - Mobile Optimized */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
         

          
        </div>
      </div>

      {/* Booking Wizard */}
      <BookingCreationWizard 
        open={isBookingOpen}
        onOpenChange={closeBooking}
      />

      {/* Quick Sale Dialog */}
      <QuickSaleDialog 
        open={isQuickSaleOpen}
        onOpenChange={closeQuickSale}
      />

      {/* Shift Selection Dialog */}
      <ShiftSelectionDialog
        open={isShiftDialogOpen}
        onOpenChange={setIsShiftDialogOpen}
        branchId={selectedBranch?.id ? Number(selectedBranch.id) : undefined}
      />
    </div>
  );
}