using FlowerShop.Application.DTOs;
using FlowerShop.Domain.Entities;

namespace FlowerShop.Application.Interfaces;

public interface IAuthService
{
    Task<AuthResultDto?> LoginAsync(LoginDto dto);
}

/// <summary>
/// Kept separate from IAuthService so Infrastructure can implement the
/// low-level token mechanics without the Application layer knowing
/// anything about JWT specifics.
/// </summary>
public interface IJwtTokenGenerator
{
    (string token, DateTime expiresAt) GenerateToken(Admin admin);
}
