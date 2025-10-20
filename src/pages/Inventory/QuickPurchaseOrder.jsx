import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { 
  Plus, Save, Send, FileText, Search, Calendar, Package, 
  CheckCircle, Clock, AlertCircle, Eye, Trash2, Edit, X,
  ShoppingCart, TrendingUp, DollarSign
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useGetSuppliersQuery } from "@/store/suppliersApi";
import { useGetAllProductsQuery } from "@/services/productApi";
import { 
  useGetQuickPurchaseOrdersQuery,
  useCreateQuickPurchaseOrderMutation,
  useUpdateQuickPurchaseOrderMutation,
  useDeleteQuickPurchaseOrderMutation,
  useChangeQuickPurchaseOrderStatusMutation,
  useGetQuickPurchaseOrderStatisticsQuery
} from "@/store/quickPurchaseOrdersApi";

const QuickPurchaseOrder = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("new");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [editMode, setEditMode] = useState(false);

  const [formData, setFormData] = useState({
    supplierId: "",
    productId: "",
    productName: "",
    quantity: "",
    unit: "وحدة",
    price: "",
    orderDate: new Date().toISOString().split('T')[0],
    expectedDeliveryDate: "",
    notes: ""
  });

  const { data: suppliersData, isLoading: suppliersLoading } = useGetSuppliersQuery({ q: "" }, {
    skip: !localStorage.getItem("authToken")
  });
  const { data: productsData, isLoading: productsLoading } = useGetAllProductsQuery(undefined, {
    skip: !localStorage.getItem("authToken")
  });
  const { data: ordersData, isLoading: ordersLoading, refetch } = useGetQuickPurchaseOrdersQuery({ 
    page: 1, 
    limit: 100 
  }, {
    skip: !localStorage.getItem("authToken")
  });
  const { data: statsData } = useGetQuickPurchaseOrderStatisticsQuery({}, {
    skip: !localStorage.getItem("authToken")
  });

  const [createOrder, { isLoading: isCreating }] = useCreateQuickPurchaseOrderMutation();
  const [updateOrder, { isLoading: isUpdating }] = useUpdateQuickPurchaseOrderMutation();
  const [deleteOrder] = useDeleteQuickPurchaseOrderMutation();
  const [changeStatus] = useChangeQuickPurchaseOrderStatusMutation();

  const suppliers = suppliersData?.data || [];
  const products = productsData?.data?.products || [];
  const orders = ordersData?.data?.orders || [];
  const stats = statsData?.data || {};

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleProductSelect = (productId) => {
    if (!productId || !products || products.length === 0) return;
    
    const product = products.find(p => p.id === parseInt(productId));
    if (product) {
      setFormData(prev => ({
        ...prev,
        productId: productId,
        productName: product.nameAr || product.productName || "",
        unit: product.unit || "وحدة",
        price: (product.price || product.sellingPrice || "").toString()
      }));
    }
  };

  const calculateTotal = () => {
    const quantity = parseFloat(formData.quantity) || 0;
    const price = parseFloat(formData.price) || 0;
    return (quantity * price).toFixed(2);
  };

  const resetForm = () => {
    setFormData({
      supplierId: "",
      productId: "",
      productName: "",
      quantity: "",
      unit: "وحدة",
      price: "",
      orderDate: new Date().toISOString().split('T')[0],
      expectedDeliveryDate: "",
      notes: ""
    });
    setEditMode(false);
    setSelectedOrder(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.supplierId) {
      toast({
        title: "خطأ",
        description: "يجب اختيار المورد",
        variant: "destructive"
      });
      return;
    }

    if (!formData.productName) {
      toast({
        title: "خطأ",
        description: "يجب إدخال اسم المنتج",
        variant: "destructive"
      });
      return;
    }

    if (!formData.quantity || parseFloat(formData.quantity) <= 0) {
      toast({
        title: "خطأ",
        description: "يجب إدخال كمية صحيحة",
        variant: "destructive"
      });
      return;
    }

    try {
      const orderData = {
        supplierId: parseInt(formData.supplierId),
        productId: formData.productId ? parseInt(formData.productId) : undefined,
        productName: formData.productName,
        quantity: parseFloat(formData.quantity),
        unit: formData.unit,
        price: parseFloat(formData.price) || 0,
        orderDate: formData.orderDate,
        expectedDeliveryDate: formData.expectedDeliveryDate || undefined,
        notes: formData.notes
      };

      if (editMode && selectedOrder) {
        await updateOrder({ id: selectedOrder.id, data: orderData }).unwrap();
        toast({
          title: "تم التحديث",
          description: "تم تحديث أمر الشراء السريع بنجاح"
        });
      } else {
        await createOrder(orderData).unwrap();
        toast({
          title: "تم الحفظ",
          description: "تم إنشاء أمر الشراء السريع بنجاح"
        });
      }

      resetForm();
      refetch();
      setActiveTab("list");
    } catch (error) {
      toast({
        title: "خطأ",
        description: error?.data?.message || "حدث خطأ أثناء حفظ أمر الشراء",
        variant: "destructive"
      });
    }
  };

  const handleEdit = (order) => {
    setFormData({
      supplierId: order.supplierId?.toString() || "",
      productId: order.productId?.toString() || "",
      productName: order.productName || "",
      quantity: order.quantity?.toString() || "",
      unit: order.unit || "وحدة",
      price: order.price?.toString() || "",
      orderDate: order.orderDate || new Date().toISOString().split('T')[0],
      expectedDeliveryDate: order.expectedDeliveryDate || "",
      notes: order.notes || ""
    });
    setSelectedOrder(order);
    setEditMode(true);
    setActiveTab("new");
  };

  const handleDelete = async (orderId) => {
    if (window.confirm("هل أنت متأكد من حذف هذا الأمر؟")) {
      try {
        await deleteOrder(orderId).unwrap();
        toast({
          title: "تم الحذف",
          description: "تم حذف أمر الشراء بنجاح"
        });
        refetch();
      } catch (error) {
        toast({
          title: "خطأ",
          description: "حدث خطأ أثناء الحذف",
          variant: "destructive"
        });
      }
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await changeStatus({ id: orderId, status: newStatus }).unwrap();
      toast({
        title: "تم التحديث",
        description: "تم تحديث حالة الأمر بنجاح"
      });
      refetch();
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء تحديث الحالة",
        variant: "destructive"
      });
    }
  };

  const handleViewDetails = (order) => {
    setSelectedOrder(order);
    setDialogOpen(true);
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      'مسودة': 'bg-gray-100 text-gray-800',
      'مرسل': 'bg-blue-100 text-blue-800',
      'مؤكد': 'bg-green-100 text-green-800',
      'مكتمل': 'bg-purple-100 text-purple-800',
      'ملغي': 'bg-red-100 text-red-800'
    };
    return statusColors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* الإحصائيات */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">إجمالي الطلبات</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                {stats.totalOrders || 0}
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">إجمالي المبلغ</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                {(stats.totalAmount || 0).toLocaleString()} ج.م
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">الطلبات النشطة</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                {orders.filter(o => o.status !== 'ملغي' && o.status !== 'مكتمل').length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* التبويبات */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-bold">أمر شراء سريع</CardTitle>
                <CardDescription>إنشاء وإدارة أوامر الشراء السريعة</CardDescription>
              </div>
              <ShoppingCart className="w-8 h-8 text-blue-600" />
            </div>
          </CardHeader>

          <CardContent>
            <div className="space-y-6">
              {/* أزرار التبويب */}
              <div className="flex gap-2 border-b">
                <Button
                  variant={activeTab === "new" ? "default" : "ghost"}
                  onClick={() => setActiveTab("new")}
                  className="rounded-b-none"
                >
                  <Plus className="w-4 h-4 ml-2" />
                  {editMode ? "تعديل طلب" : "طلب جديد"}
                </Button>
                <Button
                  variant={activeTab === "list" ? "default" : "ghost"}
                  onClick={() => setActiveTab("list")}
                  className="rounded-b-none"
                >
                  <FileText className="w-4 h-4 ml-2" />
                  قائمة الطلبات
                </Button>
              </div>

              {/* محتوى التبويبات */}
              {activeTab === "new" && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {editMode && (
                    <div className="flex items-center justify-between bg-blue-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Edit className="w-5 h-5 text-blue-600" />
                        <span className="font-semibold text-blue-900">وضع التعديل</span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={resetForm}
                      >
                        <X className="w-4 h-4 ml-1" />
                        إلغاء
                      </Button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* المورد */}
                    <div className="space-y-2">
                      <Label htmlFor="supplier">المورد *</Label>
                      <Select 
                        value={formData.supplierId} 
                        onValueChange={(value) => handleInputChange('supplierId', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="اختر المورد" />
                        </SelectTrigger>
                        <SelectContent>
                          {suppliers && suppliers.length > 0 ? (
                            suppliers.map((supplier) => {
                              const supplierId = supplier.id || supplier.supplier_id;
                              return (
                                <SelectItem key={supplierId} value={supplierId ? supplierId.toString() : "0"}>
                                  {supplier.supplierName || supplier.name_ar}
                                </SelectItem>
                              );
                            })
                          ) : (
                            <div className="p-2 text-center text-gray-500 text-sm">لا توجد موردين</div>
                          )}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* المنتج */}
                    <div className="space-y-2">
                      <Label htmlFor="product">المنتج (اختياري)</Label>
                      <Select 
                        value={formData.productId} 
                        onValueChange={handleProductSelect}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="اختر من المنتجات" />
                        </SelectTrigger>
                        <SelectContent>
                          {products && products.length > 0 ? (
                            products.map((product) => (
                              <SelectItem key={product.id} value={product.id ? product.id.toString() : "0"}>
                                {product.nameAr || product.productName}
                              </SelectItem>
                            ))
                          ) : (
                            <div className="p-2 text-center text-gray-500 text-sm">لا توجد منتجات</div>
                          )}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* اسم المنتج */}
                    <div className="space-y-2">
                      <Label htmlFor="productName">اسم المنتج *</Label>
                      <Input
                        id="productName"
                        value={formData.productName}
                        onChange={(e) => handleInputChange('productName', e.target.value)}
                        placeholder="أدخل اسم المنتج"
                        required
                      />
                    </div>

                    {/* الكمية */}
                    <div className="space-y-2">
                      <Label htmlFor="quantity">الكمية *</Label>
                      <Input
                        id="quantity"
                        type="number"
                        step="0.01"
                        value={formData.quantity}
                        onChange={(e) => handleInputChange('quantity', e.target.value)}
                        placeholder="أدخل الكمية"
                        required
                      />
                    </div>

                    {/* الوحدة */}
                    <div className="space-y-2">
                      <Label htmlFor="unit">الوحدة</Label>
                      <Input
                        id="unit"
                        value={formData.unit}
                        onChange={(e) => handleInputChange('unit', e.target.value)}
                        placeholder="وحدة القياس"
                      />
                    </div>

                    {/* السعر */}
                    <div className="space-y-2">
                      <Label htmlFor="price">السعر</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) => handleInputChange('price', e.target.value)}
                        placeholder="السعر للوحدة"
                      />
                    </div>

                    {/* تاريخ الطلب */}
                    <div className="space-y-2">
                      <Label htmlFor="orderDate">تاريخ الطلب *</Label>
                      <Input
                        id="orderDate"
                        type="date"
                        value={formData.orderDate}
                        onChange={(e) => handleInputChange('orderDate', e.target.value)}
                        required
                      />
                    </div>

                    {/* تاريخ التسليم المتوقع */}
                    <div className="space-y-2">
                      <Label htmlFor="expectedDeliveryDate">تاريخ التسليم المتوقع</Label>
                      <Input
                        id="expectedDeliveryDate"
                        type="date"
                        value={formData.expectedDeliveryDate}
                        onChange={(e) => handleInputChange('expectedDeliveryDate', e.target.value)}
                      />
                    </div>
                  </div>

                  {/* الإجمالي */}
                  {formData.quantity && formData.price && (
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold text-gray-700">الإجمالي:</span>
                        <span className="text-2xl font-bold text-green-600">
                          {calculateTotal()} ج.م
                        </span>
                      </div>
                    </div>
                  )}

                  {/* الملاحظات */}
                  <div className="space-y-2">
                    <Label htmlFor="notes">ملاحظات</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => handleInputChange('notes', e.target.value)}
                      placeholder="أدخل أي ملاحظات إضافية"
                      rows={3}
                    />
                  </div>

                  {/* أزرار الحفظ */}
                  <div className="flex gap-3">
                    <Button 
                      type="submit" 
                      className="flex-1"
                      disabled={isCreating || isUpdating}
                    >
                      <Save className="w-4 h-4 ml-2" />
                      {editMode ? "تحديث الطلب" : "حفظ الطلب"}
                    </Button>
                    {editMode && (
                      <Button 
                        type="button" 
                        variant="outline"
                        onClick={resetForm}
                      >
                        إلغاء
                      </Button>
                    )}
                  </div>
                </form>
              )}

              {activeTab === "list" && (
                <div className="space-y-4">
                  {ordersLoading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                      <p className="mt-4 text-gray-600">جاري التحميل...</p>
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="text-center py-12">
                      <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">لا توجد أوامر شراء</p>
                      <Button 
                        className="mt-4"
                        onClick={() => setActiveTab("new")}
                      >
                        <Plus className="w-4 h-4 ml-2" />
                        إنشاء أمر جديد
                      </Button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>رقم الأمر</TableHead>
                            <TableHead>المورد</TableHead>
                            <TableHead>المنتج</TableHead>
                            <TableHead>الكمية</TableHead>
                            <TableHead>السعر</TableHead>
                            <TableHead>الإجمالي</TableHead>
                            <TableHead>التاريخ</TableHead>
                            <TableHead>الحالة</TableHead>
                            <TableHead>الإجراءات</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {orders.map((order) => (
                            <TableRow key={order.id}>
                              <TableCell className="font-medium">{order.orderNumber}</TableCell>
                              <TableCell>{order.supplier?.supplierName || '-'}</TableCell>
                              <TableCell>{order.productName}</TableCell>
                              <TableCell>{order.quantity} {order.unit}</TableCell>
                              <TableCell>{order.price?.toLocaleString()} ج.م</TableCell>
                              <TableCell className="font-semibold">{order.totalAmount?.toLocaleString()} ج.م</TableCell>
                              <TableCell>{new Date(order.orderDate).toLocaleDateString('ar-EG')}</TableCell>
                              <TableCell>
                                <Badge className={getStatusBadge(order.status)}>
                                  {order.status}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleViewDetails(order)}
                                  >
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleEdit(order)}
                                  >
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleDelete(order.id)}
                                  >
                                    <Trash2 className="w-4 h-4 text-red-600" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* مودال التفاصيل */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تفاصيل الطلب</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-600">رقم الأمر</Label>
                  <p className="font-semibold">{selectedOrder.orderNumber}</p>
                </div>
                <div>
                  <Label className="text-gray-600">الحالة</Label>
                  <Badge className={getStatusBadge(selectedOrder.status)}>
                    {selectedOrder.status}
                  </Badge>
                </div>
                <div>
                  <Label className="text-gray-600">المورد</Label>
                  <p className="font-semibold">{selectedOrder.supplier?.supplierName || '-'}</p>
                </div>
                <div>
                  <Label className="text-gray-600">المنتج</Label>
                  <p className="font-semibold">{selectedOrder.productName}</p>
                </div>
                <div>
                  <Label className="text-gray-600">الكمية</Label>
                  <p className="font-semibold">{selectedOrder.quantity} {selectedOrder.unit}</p>
                </div>
                <div>
                  <Label className="text-gray-600">السعر</Label>
                  <p className="font-semibold">{selectedOrder.price?.toLocaleString()} ج.م</p>
                </div>
                <div>
                  <Label className="text-gray-600">الإجمالي</Label>
                  <p className="font-semibold text-green-600">{selectedOrder.totalAmount?.toLocaleString()} ج.م</p>
                </div>
                <div>
                  <Label className="text-gray-600">تاريخ الطلب</Label>
                  <p className="font-semibold">{new Date(selectedOrder.orderDate).toLocaleDateString('ar-EG')}</p>
                </div>
                {selectedOrder.expectedDeliveryDate && (
                  <div>
                    <Label className="text-gray-600">تاريخ التسليم المتوقع</Label>
                    <p className="font-semibold">{new Date(selectedOrder.expectedDeliveryDate).toLocaleDateString('ar-EG')}</p>
                  </div>
                )}
                {selectedOrder.notes && (
                  <div className="col-span-2">
                    <Label className="text-gray-600">ملاحظات</Label>
                    <p className="mt-1">{selectedOrder.notes}</p>
                  </div>
                )}
              </div>

              <div className="flex gap-2 pt-4 border-t">
                <Select
                  value={selectedOrder.status}
                  onValueChange={(value) => {
                    handleStatusChange(selectedOrder.id, value);
                    setDialogOpen(false);
                  }}
                >
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="تغيير الحالة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="مسودة">مسودة</SelectItem>
                    <SelectItem value="مرسل">مرسل</SelectItem>
                    <SelectItem value="مؤكد">مؤكد</SelectItem>
                    <SelectItem value="مكتمل">مكتمل</SelectItem>
                    <SelectItem value="ملغي">ملغي</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  إغلاق
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default QuickPurchaseOrder;

