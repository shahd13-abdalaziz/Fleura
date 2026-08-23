namespace FlowerShop.Domain.Entities;

/// <summary>
/// The person placing the order. No login required for customers in v1 —
/// we just capture their contact details with every order.
/// </summary>
public class Customer : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string? Email { get; set; }

    public ICollection<Order> Orders { get; set; } = new List<Order>();
}
