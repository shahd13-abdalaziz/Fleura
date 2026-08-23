namespace FlowerShop.Domain.Enums;

/// <summary>
/// The lifecycle of an order, from the moment the customer confirms it
/// until it's handed over. The admin dashboard moves an order through
/// these stages in order.
/// </summary>
public enum OrderStatus
{
    Pending = 0,        // قيد الانتظار / لسه هتراجع
    Preparing = 1,      // قيد التحضير
    OnTheWay = 2,        // في الطريق
    Delivered = 3,      // تم التسليم
    Cancelled = 4        // ملغي
}
