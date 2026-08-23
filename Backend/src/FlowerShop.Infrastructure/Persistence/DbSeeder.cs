using FlowerShop.Domain.Entities;

namespace FlowerShop.Infrastructure.Persistence;

/// <summary>
/// Seeds a default admin account and a few sample products so the app
/// is usable immediately after the first migration.
/// </summary>
public static class DbSeeder
{
    public static void Seed(AppDbContext context)
    {
        context.Database.EnsureCreated();

        if (!context.Admins.Any())
        {
            context.Admins.Add(new Admin
            {
                Username = "admin",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123"),
                FullName = "صاحب المحل"
            });
        }

        if (!context.Products.Any())
        {
            context.Products.AddRange(
                new Product
                {
                    Name = "بوكيه ورد أحمر كلاسيك",
                    Description = "بوكيه ورد طبيعي أحمر، مثالي لعيد الحب والمناسبات الرومانسية",
                    Price = 350,
                    ImageUrl = "https://placehold.co/400x400?text=Red+Bouquet",
                    Category = "خطوبة",
                    IsAvailable = true
                },
                new Product
                {
                    Name = "بوكيه ورد ملون",
                    Description = "تشكيلة ورد ملون منعشة تناسب أعياد الميلاد",
                    Price = 280,
                    ImageUrl = "https://placehold.co/400x400?text=Mixed+Bouquet",
                    Category = "عيد ميلاد",
                    IsAvailable = true
                },
                new Product
                {
                    Name = "بوكيه ورد أبيض",
                    Description = "بوكيه أنيق باللون الأبيض يناسب التهنئة والمناسبات الرسمية",
                    Price = 300,
                    ImageUrl = "https://placehold.co/400x400?text=White+Bouquet",
                    Category = "تهنئة",
                    IsAvailable = true
                }
            );
        }

        context.SaveChanges();
    }
}
