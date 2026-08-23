namespace FlowerShop.Domain.Entities;

/// <summary>
/// The shop owner / staff account that logs into the dashboard.
/// Password is stored as a salted hash, never plain text.
/// </summary>
public class Admin : BaseEntity
{
    public string Username { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
}
