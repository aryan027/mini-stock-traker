import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddStockComponent } from '../../components/add-stock/add-stock.component';
import { StockListComponent } from '../../components/stock-list/stock-list.component';
import { PortfolioValueComponent } from '../../components/portfolio-value/portfolio-value.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    AddStockComponent,
    StockListComponent,
    PortfolioValueComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  title = 'Mini Stock Tracker';
}
