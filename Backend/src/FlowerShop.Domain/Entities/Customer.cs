namespace FlowerShop.Domain.Entities;

/// <summary>
/// The person placing the order. Can stay a guest (PasswordHash null,
/// created automatically from checkout details), or register a real
/// account to log in and see their order history.
/// </summary>
public class Customer : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string? PasswordHash { get; set; }

    public ICollection<Order> Orders { get; set; } = new List<Order>();
}
