using MiniStockTracker.Modals;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace MiniStockTracker.Services
{
    public interface IStockService
    {
        Task<Stock?> AddStockAsync(Stock stock);
        Task<Stock?> UpdateStockQuantityAsync(string symbol, int quantity);
        Task<List<StockSummary>> GetStocksAsync();
        Task<decimal> GetPortfolioValueAsync();
    }

    public class StockSummary
    {
        public string Symbol { get; set; } = string.Empty;
        public int Quantity { get; set; }
        public decimal AverageBuyPrice { get; set; }
        public decimal TotalInvested { get; set; }
    }
}
