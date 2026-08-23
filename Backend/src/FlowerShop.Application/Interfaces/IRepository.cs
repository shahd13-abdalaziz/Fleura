using System.Linq.Expressions;

namespace FlowerShop.Application.Interfaces;

/// <summary>
/// Generic data-access contract. The Application layer depends only on
/// this interface, never on EF Core directly — that's what keeps the
/// architecture "clean" (Infrastructure implements it).
/// </summary>
public interface IRepository<T> where T : class
{
    Task<T?> GetByIdAsync(int id, params string[] includes);
    Task<List<T>> GetAllAsync(Expression<Func<T, bool>>? filter = null, params string[] includes);
    Task<T> AddAsync(T entity);
    void Update(T entity);
    void Remove(T entity);
    Task<bool> SaveChangesAsync();
}
