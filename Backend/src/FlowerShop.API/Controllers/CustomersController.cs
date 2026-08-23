using FlowerShop.Application.DTOs;
using FlowerShop.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FlowerShop.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CustomersController : ControllerBase
{
    private readonly ICustomerAuthService _customerAuthService;
    private readonly IOrderService _orderService;

    public CustomersController(ICustomerAuthService customerAuthService, IOrderService orderService)
    {
        _customerAuthService = customerAuthService;
        _orderService = orderService;
    }

    // POST api/customers/register   -> public, creates a customer account
    // (or "claims" a guest record that already ordered with this phone)
    [HttpPost("register")]
    [AllowAnonymous]
    public async Task<ActionResult<CustomerAuthResultDto>> Register(RegisterCustomerDto dto)
    {
        try
        {
            var result = await _customerAuthService.RegisterAsync(dto);
            return Ok(result);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    // POST api/customers/login   -> public
    [HttpPost("login")]
    [AllowAnonymous]
    public async Task<ActionResult<CustomerAuthResultDto>> Login(LoginCustomerDto dto)
    {
        var result = await _customerAuthService.LoginAsync(dto);
        if (result is null)
            return Unauthorized(new { message = "رقم الموبايل أو كلمة المرور غير صحيحة" });

        return Ok(result);
    }

    // GET api/customers/me/orders   -> customer only, their own order history
    [HttpGet("me/orders")]
    [Authorize(Roles = "Customer")]
    public async Task<ActionResult<List<OrderDto>>> MyOrders()
    {
        var customerId = int.Parse(User.FindFirst("uid")!.Value);
        var orders = await _orderService.GetByCustomerIdAsync(customerId);
        return Ok(orders);
    }
}
