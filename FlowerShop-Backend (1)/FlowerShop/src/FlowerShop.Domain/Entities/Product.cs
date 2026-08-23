namespace FlowerShop.Domain.Entities;

/// <summary>
/// A bouquet (or any item) the shop sells. Managed entirely by the admin
/// through the dashboard (create / edit / delete / toggle availability).
/// </summary>
public class Product : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty; // e.g. عيد ميلاد، خطوبة، عيد الحب
    public bool IsAvailable { get; set; } = true;

    public ICollection<Order> Orders { get; set; } = new List<Order>();
}
