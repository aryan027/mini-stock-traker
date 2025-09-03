import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StockService } from '../../services/stock.service';
import { Stock } from '../../models/stock.model';

@Component({
  selector: 'app-stock-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './stock-list.component.html',
  styleUrl: './stock-list.component.scss'
})
export class StockListComponent implements OnInit {
  stocks = signal<Stock[]>([]);
  isLoading = signal(false);
  error = signal<string | null>(null);
  editingStock = signal<string | null>(null);
  editQuantity = signal<number>(0);

  constructor(private stockService: StockService) {}

  ngOnInit(): void {
    this.loadStocks();
  }

  loadStocks(): void {
    this.isLoading.set(true);
    this.error.set(null);

    this.stockService.getStocks().subscribe({
      next: (stocks) => {
        this.stocks.set(stocks);
        this.stockService.updateStocks(stocks);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading stocks:', err);
        if (err.status === 0) {
          this.error.set('Cannot connect to server. Please ensure the backend is running on http://localhost:5000');
        } else if (err.status === 404) {
          this.error.set('API endpoint not found. Please check the backend configuration.');
        } else {
          this.error.set(err.error?.message || `Failed to load stocks (${err.status})`);
        }
        this.isLoading.set(false);
      }
    });
  }

  startEdit(stock: Stock): void {
    this.editingStock.set(stock.symbol);
    this.editQuantity.set(stock.quantity);
  }

  cancelEdit(): void {
    this.editingStock.set(null);
    this.editQuantity.set(0);
  }

  saveEdit(symbol: string): void {
    if (this.editQuantity() <= 0) {
      this.error.set('Quantity must be greater than 0');
      return;
    }

    this.isLoading.set(true);
    this.error.set(null);

    this.stockService.updateStock(symbol, { quantity: this.editQuantity() }).subscribe({
      next: (updatedStock) => {
        this.stocks.update(stocks => 
          stocks.map(stock => 
            stock.symbol === symbol ? updatedStock : stock
          )
        );
        this.stockService.updateStocks(this.stocks());
        this.editingStock.set(null);
        this.editQuantity.set(0);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Failed to update stock');
        this.isLoading.set(false);
      }
    });
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  }

  formatNumber(value: number): string {
    return new Intl.NumberFormat('en-US').format(value);
  }
}
