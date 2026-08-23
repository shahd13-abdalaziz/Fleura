using FlowerShop.Domain.Enums;

namespace FlowerShop.Domain.Entities;

/// <summary>
/// A single order for one bouquet. Kept simple (one product per order)
/// to match the v1 scope described — can grow into an OrderItems table
/// later if the shop needs multi-product carts.
/// </summary>
public class Order : BaseEntity
{
    public int CustomerId { get; set; }
    public Customer Customer { get; set; } = null!;

    public int ProductId { get; set; }
    public Product Product { get; set; } = null!;

    public int Quantity { get; set; } = 1;
    public decimal TotalPrice { get; set; }

    public string Occasion { get; set; } = string.Empty;      // عيد ميلاد، خطوبة...
    public string? CardMessage { get; set; }                  // الرسالة اللي تتحط مع الورد
    public string DeliveryAddress { get; set; } = string.Empty;
    public DateTime DeliveryTime { get; set; }

    public OrderStatus Status { get; set; } = OrderStatus.Pending;
}
