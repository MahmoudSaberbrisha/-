const repo = require("../Model/repository/quickPurchaseOrderRepository");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");

class QuickPurchaseOrderController {
  // إنشاء أمر شراء سريع جديد
  create = catchAsync(async (req, res, next) => {
    const orderData = {
      ...req.body,
      createdBy: req.user?.id
    };

    const order = await repo.create(orderData);
    
    res.status(201).json({
      status: "success",
      message: "تم إنشاء أمر الشراء السريع بنجاح",
      data: order
    });
  });

  // جلب أمر شراء سريع بالمعرف
  get = catchAsync(async (req, res, next) => {
    const order = await repo.findById(req.params.id);
    
    if (!order) {
      return next(new AppError("أمر الشراء السريع غير موجود", 404));
    }

    res.status(200).json({
      status: "success",
      data: order
    });
  });

  // جلب قائمة أوامر الشراء السريعة
  list = catchAsync(async (req, res, next) => {
    const result = await repo.findAll(req.query);
    
    res.status(200).json({
      status: "success",
      results: result.orders.length,
      data: {
        orders: result.orders,
        pagination: result.pagination
      }
    });
  });

  // تحديث أمر شراء سريع
  update = catchAsync(async (req, res, next) => {
    const updated = await repo.update(req.params.id, req.body);
    
    if (!updated) {
      return next(new AppError("أمر الشراء السريع غير موجود", 404));
    }

    res.status(200).json({
      status: "success",
      message: "تم تحديث أمر الشراء السريع بنجاح",
      data: updated
    });
  });

  // حذف أمر شراء سريع
  delete = catchAsync(async (req, res, next) => {
    const result = await repo.delete(req.params.id);
    
    res.status(200).json({
      status: "success",
      message: result.message
    });
  });

  // جلب الإحصائيات
  statistics = catchAsync(async (req, res, next) => {
    const stats = await repo.getStatistics(req.query);
    
    res.status(200).json({
      status: "success",
      data: stats
    });
  });

  // تغيير حالة أمر الشراء
  changeStatus = catchAsync(async (req, res, next) => {
    const { status } = req.body;
    
    if (!status) {
      return next(new AppError("يجب تحديد الحالة", 400));
    }

    const updated = await repo.update(req.params.id, { status });
    
    res.status(200).json({
      status: "success",
      message: "تم تغيير حالة أمر الشراء السريع بنجاح",
      data: updated
    });
  });
}

module.exports = new QuickPurchaseOrderController();

