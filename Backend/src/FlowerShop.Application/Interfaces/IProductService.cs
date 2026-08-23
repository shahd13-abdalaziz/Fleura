using FlowerShop.Application.DTOs;

namespace FlowerShop.Application.Interfaces;

public interface IProductService
{
    Task<List<ProductDto>> GetAllAsync(bool onlyAvailable);
    Task<ProductDto?> GetByIdAsync(int id);
    Task<ProductDto> CreateAsync(CreateProductDto dto);
    Task<bool> UpdateAsync(int id, UpdateProductDto dto);
    Task<bool> DeleteAsync(int id);
}
