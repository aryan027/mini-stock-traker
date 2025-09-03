using Microsoft.AspNetCore.Mvc;
using MiniStockTracker.Modals;
using MiniStockTracker.Services;
using MiniStockTracker.DTOs;

namespace MiniStockTracker.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StocksController : ControllerBase
    {
        private readonly IStockService _service;
        public StocksController(IStockService service)
        {
            _service = service;
        }

        // POST /api/stocks
        [HttpPost]
        public async Task<IActionResult> AddStock([FromBody] AddStockDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);
            var stock = new Stock
            {
                Symbol = dto.Symbol,
                Quantity = dto.Quantity,
                Price = dto.Price
            };
            var result = await _service.AddStockAsync(stock);
            if (result == null)
                return BadRequest("Stock already exists. Use update endpoint.");
            return Ok(result);
        }

        // PUT /api/stocks/{symbol}
        [HttpPut("{symbol}")]
        public async Task<IActionResult> UpdateQuantity(string symbol, [FromBody] UpdateStockQuantityDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);
            var result = await _service.UpdateStockQuantityAsync(symbol, dto.Quantity);
            if (result == null) return NotFound();
            return Ok(result);
        }

        // GET /api/stocks
        [HttpGet]
        public async Task<IActionResult> GetStocks()
        {
            var result = await _service.GetStocksAsync();
            return Ok(result);
        }

        // GET /api/portfolio/value
        [HttpGet("/api/portfolio/value")]
        public async Task<IActionResult> GetPortfolioValue()
        {
            var value = await _service.GetPortfolioValueAsync();
            return Ok(new { TotalPortfolioValue = value });
        }
    }
}
