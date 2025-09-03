import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StockService } from '../../services/stock.service';
import { PortfolioValue } from '../../models/stock.model';

@Component({
  selector: 'app-portfolio-value',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio-value.component.html',
  styleUrl: './portfolio-value.component.scss'
})
export class PortfolioValueComponent implements OnInit {
  portfolioValue = signal<PortfolioValue | null>(null);
  isLoading = signal(false);
  error = signal<string | null>(null);
  lastUpdated = signal<Date | null>(null);

  constructor(private stockService: StockService) {}

  ngOnInit(): void {
    this.loadPortfolioValue();
  }

  loadPortfolioValue(): void {
    this.isLoading.set(true);
    this.error.set(null);

    this.stockService.getPortfolioValue().subscribe({
      next: (value) => {
        this.portfolioValue.set(value);
        this.lastUpdated.set(new Date());
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading portfolio value:', err);
        if (err.status === 0) {
          this.error.set('Cannot connect to server. Please ensure the backend is running on http://localhost:5000');
        } else if (err.status === 404) {
          this.error.set('API endpoint not found. Please check the backend configuration.');
        } else {
          this.error.set(err.error?.message || `Failed to load portfolio value (${err.status})`);
        }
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

  formatLastUpdated(date: Date): string {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }).format(date);
  }
}
