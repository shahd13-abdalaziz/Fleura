using FlowerShop.Application.DTOs;
using FlowerShop.Application.Interfaces;
using FlowerShop.Domain.Enums;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FlowerShop.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdersController : ControllerBase
{
    private readonly IOrderService _orderService;

    public OrdersController(IOrderService orderService)
    {
        _orderService = orderService;
    }

    // POST api/orders   -> public (guest) or logged-in customer, confirms a bouquet order
    [HttpPost]
    [AllowAnonymous]
    public async Task<ActionResult<OrderDto>> Create(CreateOrderDto dto)
    {
        // Security: never trust a CustomerId sent in the request body — a guest
        // could spoof someone else's account. If a valid "Customer" JWT is
        // attached, use ITS id instead; otherwise this is a guest checkout.
        var authenticatedCustomerId = User.Identity?.IsAuthenticated == true && User.IsInRole("Customer")
            ? int.Parse(User.FindFirst("uid")!.Value)
            : (int?)null;

        var safeDto = dto with { CustomerId = authenticatedCustomerId };

        try
        {
            var order = await _orderService.CreateAsync(safeDto);
            return CreatedAtAction(nameof(GetById), new { id = order.Id }, order);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    // GET api/orders               -> admin only, dashboard order list
    // GET api/orders?status=Preparing -> admin only, filter by status
    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<List<OrderDto>>> GetAll([FromQuery] OrderStatus? status = null)
    {
        var orders = await _orderService.GetAllAsync(status);
        return Ok(orders);
    }

    // GET api/orders/5   -> admin only, order details
    [HttpGet("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<OrderDto>> GetById(int id)
    {
        var order = await _orderService.GetByIdAsync(id);
        return order is null ? NotFound() : Ok(order);
    }

    // GET api/orders/5/track   -> public, used by the customer tracking page (no phone number exposed)
    [HttpGet("{id:int}/track")]
    [AllowAnonymous]
    public async Task<ActionResult<OrderTrackingDto>> Track(int id)
    {
        var tracking = await _orderService.GetTrackingInfoAsync(id);
        return tracking is null ? NotFound() : Ok(tracking);
    }

    // PUT api/orders/5/status   -> admin only, move order through the pipeline
    [HttpPut("{id:int}/status")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateStatus(int id, UpdateOrderStatusDto dto)
    {
        var updated = await _orderService.UpdateStatusAsync(id, dto.Status);
        return updated ? NoContent() : NotFound();
    }
}
