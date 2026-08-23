using FlowerShop.Application.DTOs;
using FlowerShop.Application.Interfaces;
using FlowerShop.Domain.Entities;

namespace FlowerShop.Application.Services;

public class AuthService : IAuthService
{
    private readonly IRepository<Admin> _admins;
    private readonly IJwtTokenGenerator _tokenGenerator;

    public AuthService(IRepository<Admin> admins, IJwtTokenGenerator tokenGenerator)
    {
        _admins = admins;
        _tokenGenerator = tokenGenerator;
    }

    public async Task<AuthResultDto?> LoginAsync(LoginDto dto)
    {
        var admin = (await _admins.GetAllAsync(a => a.Username == dto.Username))
            .FirstOrDefault();

        if (admin is null || !BCrypt.Net.BCrypt.Verify(dto.Password, admin.PasswordHash))
            return null;

        var (token, expiresAt) = _tokenGenerator.GenerateToken(admin.Id, admin.Username, admin.FullName, "Admin");
        return new AuthResultDto(token, admin.Username, admin.FullName, expiresAt);
    }
}
