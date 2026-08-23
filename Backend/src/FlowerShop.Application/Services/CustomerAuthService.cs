using FlowerShop.Application.DTOs;
using FlowerShop.Application.Interfaces;
using FlowerShop.Domain.Entities;

namespace FlowerShop.Application.Services;

public class CustomerAuthService : ICustomerAuthService
{
    private readonly IRepository<Customer> _customers;
    private readonly IJwtTokenGenerator _tokenGenerator;

    public CustomerAuthService(IRepository<Customer> customers, IJwtTokenGenerator tokenGenerator)
    {
        _customers = customers;
        _tokenGenerator = tokenGenerator;
    }

    public async Task<CustomerAuthResultDto> RegisterAsync(RegisterCustomerDto dto)
    {
        var existing = (await _customers.GetAllAsync(c => c.Phone == dto.Phone)).FirstOrDefault();

        Customer customer;
        if (existing is not null)
        {
            // A guest customer already exists with this phone (from a past order).
            // Registering "claims" that record instead of creating a duplicate —
            // but only if it isn't already a real account.
            if (existing.PasswordHash is not null)
                throw new InvalidOperationException("رقم الموبايل ده مسجل بحساب بالفعل");

            existing.Name = dto.Name;
            existing.Email = dto.Email ?? existing.Email;
            existing.PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password);
            _customers.Update(existing);
            customer = existing;
        }
        else
        {
            customer = new Customer
            {
                Name = dto.Name,
                Phone = dto.Phone,
                Email = dto.Email,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password)
            };
            await _customers.AddAsync(customer);
        }

        await _customers.SaveChangesAsync();

        var (token, expiresAt) = _tokenGenerator.GenerateToken(customer.Id, customer.Phone, customer.Name, "Customer");
        return new CustomerAuthResultDto(token, customer.Id, customer.Name, customer.Phone, expiresAt);
    }

    public async Task<CustomerAuthResultDto?> LoginAsync(LoginCustomerDto dto)
    {
        var customer = (await _customers.GetAllAsync(c => c.Phone == dto.Phone)).FirstOrDefault();

        if (customer is null || customer.PasswordHash is null || !BCrypt.Net.BCrypt.Verify(dto.Password, customer.PasswordHash))
            return null;

        var (token, expiresAt) = _tokenGenerator.GenerateToken(customer.Id, customer.Phone, customer.Name, "Customer");
        return new CustomerAuthResultDto(token, customer.Id, customer.Name, customer.Phone, expiresAt);
    }
}
