using System.Linq.Expressions;
using FlowerShop.Application.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace FlowerShop.Infrastructure.Persistence;

/// <summary>
/// Single generic implementation shared by every entity. Keeps
/// Infrastructure thin — no repeated boilerplate per entity type.
/// </summary>
public class Repository<T> : IRepository<T> where T : class
{
    private readonly AppDbContext _context;
    private readonly DbSet<T> _dbSet;

    public Repository(AppDbContext context)
    {
        _context = context;
        _dbSet = context.Set<T>();
    }

    public async Task<T?> GetByIdAsync(int id, params string[] includes)
    {
        IQueryable<T> query = _dbSet;
        foreach (var include in includes)
            query = query.Include(include);

        // Assumes an int primary key named "Id" (true for every entity here).
        return await query.FirstOrDefaultAsync(BuildIdFilter(id));
    }

    public async Task<List<T>> GetAllAsync(Expression<Func<T, bool>>? filter = null, params string[] includes)
    {
        IQueryable<T> query = _dbSet;
        foreach (var include in includes)
            query = query.Include(include);

        if (filter is not null)
            query = query.Where(filter);

        return await query.ToListAsync();
    }

    public async Task<T> AddAsync(T entity)
    {
        await _dbSet.AddAsync(entity);
        return entity;
    }

    public void Update(T entity) => _dbSet.Update(entity);

    public void Remove(T entity) => _dbSet.Remove(entity);

    public async Task<bool> SaveChangesAsync() => await _context.SaveChangesAsync() >= 0;

    private static Expression<Func<T, bool>> BuildIdFilter(int id)
    {
        var parameter = Expression.Parameter(typeof(T), "e");
        var property = Expression.Property(parameter, "Id");
        var constant = Expression.Constant(id);
        var equal = Expression.Equal(property, constant);
        return Expression.Lambda<Func<T, bool>>(equal, parameter);
    }
}
