namespace FlowerShop.Domain.Entities;

/// <summary>
/// Base class for all domain entities. Keeps a single source of truth
/// for the Id and creation timestamp so every table looks consistent.
/// </summary>
public abstract class BaseEntity
{
    public int Id { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
