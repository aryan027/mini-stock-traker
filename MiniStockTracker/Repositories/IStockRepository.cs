using MiniStockTracker.Modals;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace MiniStockTracker.Repositories
{
    public interface IStockRepository
    {
        Task<Stock?> GetBySymbolAsync(string symbol);
        Task<List<Stock>> GetAllAsync();
        Task AddAsync(Stock stock);
        Task UpdateAsync(Stock stock);
    }
}
