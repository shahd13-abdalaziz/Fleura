namespace FlowerShop.Application.DTOs;

// What the customer / admin sees when listing products
public record ProductDto(
    int Id,
    string Name,
    string Description,
    decimal Price,
    string ImageUrl,
    string Category,
    bool IsAvailable
);

// What the admin sends to create a new bouquet
public record CreateProductDto(
    string Name,
    string Description,
    decimal Price,
    string ImageUrl,
    string Category
);

// What the admin sends to edit an existing bouquet
public record UpdateProductDto(
    string Name,
    string Description,
    decimal Price,
    string ImageUrl,
    string Category,
    bool IsAvailable
);
