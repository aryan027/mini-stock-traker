using MiniStockTracker.Modals;
using MiniStockTracker.Repositories;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace MiniStockTracker.Services
{
    public class StockService : IStockService
    {
        private readonly IStockRepository _repo;
        public StockService(IStockRepository repo)
        {
            _repo = repo;
        }

        public async Task<Stock?> AddStockAsync(Stock stock)
        {
            var existing = await _repo.GetBySymbolAsync(stock.Symbol);
            if (existing != null) return null;
            stock.CreatedAt = DateTime.UtcNow;
            stock.UpdatedAt = DateTime.UtcNow;
            await _repo.AddAsync(stock);
            return stock;
        }

        public async Task<Stock?> UpdateStockQuantityAsync(string symbol, int quantity)
        {
            var stock = await _repo.GetBySymbolAsync(symbol);
            if (stock == null) return null;
            stock.Quantity = quantity;
            stock.UpdatedAt = DateTime.UtcNow;
            await _repo.UpdateAsync(stock);
            return stock;
        }

        public async Task<List<StockSummary>> GetStocksAsync()
        {
            var stocks = await _repo.GetAllAsync();
            return stocks.Select(s => new StockSummary
            {
                Symbol = s.Symbol,
                Quantity = s.Quantity,
                AverageBuyPrice = s.Quantity > 0 ? s.Price : 0,
                TotalInvested = s.Quantity * s.Price
            }).ToList();
        }

        public async Task<decimal> GetPortfolioValueAsync()
        {
            var stocks = await _repo.GetAllAsync();
            return stocks.Sum(s => s.Quantity * GetMockMarketPrice(s.Symbol));
        }

        private decimal GetMockMarketPrice(string symbol)
        {
            return symbol switch
            {
                "AAPL" => 180,
                "MSFT" => 320,
                "GOOG" => 2700,
                _ => 100
            };
        }
    }
}
