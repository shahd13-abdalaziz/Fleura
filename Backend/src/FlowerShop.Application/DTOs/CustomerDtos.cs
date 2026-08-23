namespace FlowerShop.Application.DTOs;

public record RegisterCustomerDto(string Name, string Phone, string? Email, string Password);

public record LoginCustomerDto(string Phone, string Password);

public record CustomerAuthResultDto(
    string Token,
    int CustomerId,
    string Name,
    string Phone,
    DateTime ExpiresAt
);
