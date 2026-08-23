using FlowerShop.Domain.Enums;

namespace FlowerShop.Application.DTOs;

// Sent by the customer when they confirm the order on the website
public record CreateOrderDto(
    string CustomerName,
    string CustomerPhone,
    string? CustomerEmail,
    int ProductId,
    int Quantity,
    string Occasion,
    string? CardMessage,
    string DeliveryAddress,
    DateTime DeliveryTime
);

// Returned to the customer after placing the order / shown in the dashboard
public record OrderDto(
    int Id,
    string CustomerName,
    string CustomerPhone,
    string ProductName,
    int Quantity,
    decimal TotalPrice,
    string Occasion,
    string? CardMessage,
    string DeliveryAddress,
    DateTime DeliveryTime,
    OrderStatus Status,
    DateTime CreatedAt
);

// Sent by the admin to move an order to the next stage
public record UpdateOrderStatusDto(OrderStatus Status);

// Returned by the public tracking endpoint — deliberately excludes the
// customer's phone number since anyone with the order id can call it.
public record OrderTrackingDto(
    int Id,
    string CustomerName,
    string ProductName,
    int Quantity,
    decimal TotalPrice,
    string DeliveryAddress,
    DateTime DeliveryTime,
    OrderStatus Status,
    DateTime CreatedAt
);
