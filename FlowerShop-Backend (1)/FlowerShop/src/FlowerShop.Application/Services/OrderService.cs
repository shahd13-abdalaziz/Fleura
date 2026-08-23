using FlowerShop.Application.DTOs;
using FlowerShop.Application.Interfaces;
using FlowerShop.Domain.Entities;
using FlowerShop.Domain.Enums;

namespace FlowerShop.Application.Services;

public class OrderService : IOrderService
{
    private readonly IRepository<Order> _orders;
    private readonly IRepository<Product> _products;
    private readonly IRepository<Customer> _customers;

    public OrderService(
        IRepository<Order> orders,
        IRepository<Product> products,
        IRepository<Customer> customers)
    {
        _orders = orders;
        _products = products;
        _customers = customers;
    }

    public async Task<OrderDto> CreateAsync(CreateOrderDto dto)
    {
        var product = await _products.GetByIdAsync(dto.ProductId)
            ?? throw new InvalidOperationException("المنتج غير موجود");

        if (!product.IsAvailable)
            throw new InvalidOperationException("المنتج غير متاح حاليًا");

        // Try to find an existing customer by phone, otherwise create one.
        var existing = (await _customers.GetAllAsync(c => c.Phone == dto.CustomerPhone))
            .FirstOrDefault();

        Customer customer;
        if (existing is not null)
        {
            customer = existing;
        }
        else
        {
            customer = new Customer
            {
                Name = dto.CustomerName,
                Phone = dto.CustomerPhone,
                Email = dto.CustomerEmail
            };
            await _customers.AddAsync(customer);
            await _customers.SaveChangesAsync();
        }

        var order = new Order
        {
            CustomerId = customer.Id,
            ProductId = product.Id,
            Quantity = dto.Quantity <= 0 ? 1 : dto.Quantity,
            TotalPrice = product.Price * (dto.Quantity <= 0 ? 1 : dto.Quantity),
            Occasion = dto.Occasion,
            CardMessage = dto.CardMessage,
            DeliveryAddress = dto.DeliveryAddress,
            DeliveryTime = dto.DeliveryTime,
            Status = OrderStatus.Pending
        };

        await _orders.AddAsync(order);
        await _orders.SaveChangesAsync();

        return new OrderDto(
            order.Id, customer.Name, customer.Phone, product.Name,
            order.Quantity, order.TotalPrice, order.Occasion, order.CardMessage,
            order.DeliveryAddress, order.DeliveryTime, order.Status, order.CreatedAt);
    }

    public async Task<List<OrderDto>> GetAllAsync(OrderStatus? statusFilter = null)
    {
        var orders = statusFilter is null
            ? await _orders.GetAllAsync(includes: new[] { "Customer", "Product" })
            : await _orders.GetAllAsync(o => o.Status == statusFilter, "Customer", "Product");

        // Note: with a real EF repository, Customer/Product should be
        // eager-loaded (Include) — see Infrastructure/Repository.cs.
        return orders
            .OrderByDescending(o => o.CreatedAt)
            .Select(o => new OrderDto(
                o.Id, o.Customer.Name, o.Customer.Phone, o.Product.Name,
                o.Quantity, o.TotalPrice, o.Occasion, o.CardMessage,
                o.DeliveryAddress, o.DeliveryTime, o.Status, o.CreatedAt))
            .ToList();
    }

    public async Task<OrderDto?> GetByIdAsync(int id)
    {
        var o = await _orders.GetByIdAsync(id, "Customer", "Product");
        if (o is null) return null;

        return new OrderDto(
            o.Id, o.Customer.Name, o.Customer.Phone, o.Product.Name,
            o.Quantity, o.TotalPrice, o.Occasion, o.CardMessage,
            o.DeliveryAddress, o.DeliveryTime, o.Status, o.CreatedAt);
    }

    public async Task<OrderTrackingDto?> GetTrackingInfoAsync(int id)
    {
        var o = await _orders.GetByIdAsync(id, "Customer", "Product");
        if (o is null) return null;

        return new OrderTrackingDto(
            o.Id, o.Customer.Name, o.Product.Name, o.Quantity, o.TotalPrice,
            o.DeliveryAddress, o.DeliveryTime, o.Status, o.CreatedAt);
    }

    public async Task<bool> UpdateStatusAsync(int id, OrderStatus newStatus)
    {
        var order = await _orders.GetByIdAsync(id);
        if (order is null) return false;

        order.Status = newStatus;
        _orders.Update(order);
        return await _orders.SaveChangesAsync();
    }
}
