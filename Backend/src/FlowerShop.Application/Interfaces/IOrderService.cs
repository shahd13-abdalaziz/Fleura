using FlowerShop.Application.DTOs;
using FlowerShop.Domain.Enums;

namespace FlowerShop.Application.Interfaces;

public interface IOrderService
{
    Task<OrderDto> CreateAsync(CreateOrderDto dto);
    Task<List<OrderDto>> GetAllAsync(OrderStatus? statusFilter = null);
    Task<OrderDto?> GetByIdAsync(int id);
    Task<List<OrderDto>> GetByCustomerIdAsync(int customerId);
    Task<OrderTrackingDto?> GetTrackingInfoAsync(int id);
    Task<bool> UpdateStatusAsync(int id, OrderStatus newStatus);
}
