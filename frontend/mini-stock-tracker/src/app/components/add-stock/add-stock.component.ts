import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StockService } from '../../services/stock.service';
import { AddStockRequest } from '../../models/stock.model';

@Component({
  selector: 'app-add-stock',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-stock.component.html',
  styleUrl: './add-stock.component.scss'
})
export class AddStockComponent {
  stockForm = signal({
    symbol: '',
    quantity: 0,
    price: 0
  });

  isLoading = signal(false);
  error = signal<string | null>(null);
  success = signal<string | null>(null);

  constructor(private stockService: StockService) {}

  onSubmit(): void {
    if (this.validateForm()) {
      this.isLoading.set(true);
      this.error.set(null);
      this.success.set(null);

      const stockData: AddStockRequest = {
        symbol: this.stockForm().symbol.toUpperCase(),
        quantity: this.stockForm().quantity,
        price: this.stockForm().price
      };

      this.stockService.addStock(stockData).subscribe({
        next: (stock) => {
          this.success.set(`Stock ${stock.symbol} added successfully!`);
          this.resetForm();
          this.loadStocks();
          this.isLoading.set(false);
        },
        error: (err) => {
          console.error('Error adding stock:', err);
          if (err.status === 0) {
            this.error.set('Cannot connect to server. Please ensure the backend is running ');
          } else if (err.status === 404) {
            this.error.set('API endpoint not found. Please check the backend configuration.');
          } else {
            this.error.set(err.error?.message || `Failed to add stock (${err.status})`);
          }
          this.isLoading.set(false);
        }
      });
    }
  }

  private validateForm(): boolean {
    const form = this.stockForm();
    if (!form.symbol.trim()) {
      this.error.set('Symbol is required');
      return false;
    }
    if (form.quantity <= 0) {
      this.error.set('Quantity must be greater than 0');
      return false;
    }
    if (form.price <= 0) {
      this.error.set('Price must be greater than 0');
      return false;
    }
    return true;
  }

  private resetForm(): void {
    this.stockForm.set({
      symbol: '',
      quantity: 0,
      price: 0
    });
  }

  private loadStocks(): void {
    this.stockService.getStocks().subscribe({
      next: (stocks) => {
        this.stockService.updateStocks(stocks);
      },
      error: (err) => {
        console.error('Failed to load stocks:', err);
        // Don't show error here as it's called after successful add
      }
    });
  }

  updateSymbol(value: string): void {
    this.stockForm.update(form => ({ ...form, symbol: value }));
  }

  updateQuantity(value: number): void {
    this.stockForm.update(form => ({ ...form, quantity: value }));
  }

  updatePrice(value: number): void {
    this.stockForm.update(form => ({ ...form, price: value }));
  }
}
