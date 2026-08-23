namespace FlowerShop.Application.DTOs;

public record LoginDto(string Username, string Password);

public record AuthResultDto(string Token, string Username, string FullName, DateTime ExpiresAt);
