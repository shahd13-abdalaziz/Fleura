using FlowerShop.Application.DTOs;

namespace FlowerShop.Application.Interfaces;

public interface IAuthService
{
    Task<AuthResultDto?> LoginAsync(LoginDto dto);
}

/// <summary>
/// Kept separate from IAuthService so Infrastructure can implement the
/// low-level token mechanics without the Application layer knowing
/// anything about JWT specifics. Generic over "id/subject/displayName/role"
/// so both Admin and Customer logins can share one implementation.
/// </summary>
public interface IJwtTokenGenerator
{
    (string token, DateTime expiresAt) GenerateToken(int id, string subject, string displayName, string role);
}

public interface ICustomerAuthService
{
    Task<CustomerAuthResultDto> RegisterAsync(RegisterCustomerDto dto);
    Task<CustomerAuthResultDto?> LoginAsync(LoginCustomerDto dto);
}
