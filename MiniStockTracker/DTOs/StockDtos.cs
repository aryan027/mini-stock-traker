using System.ComponentModel.DataAnnotations;

namespace MiniStockTracker.DTOs
{
    public class AddStockDto
    {
        [Required]
        [StringLength(10)]
        public string Symbol { get; set; } = string.Empty;

        [Range(1, int.MaxValue)]
        public int Quantity { get; set; }

        [Range(0.01, double.MaxValue)]
        public decimal Price { get; set; }
    }

    public class UpdateStockQuantityDto
    {
        [Range(1, int.MaxValue)]
        public int Quantity { get; set; }
    }
}
