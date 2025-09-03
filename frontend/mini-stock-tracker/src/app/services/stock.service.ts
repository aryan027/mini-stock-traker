import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { Stock, AddStockRequest, UpdateStockRequest, PortfolioValue } from '../models/stock.model';
import { API_CONFIG } from '../config/api.config';

@Injectable({
  providedIn: 'root'
})
export class StockService {
  private readonly apiUrl = API_CONFIG.baseUrl;
  private stocksSubject = new BehaviorSubject<Stock[]>([]);
  public stocks$ = this.stocksSubject.asObservable();

  constructor(private http: HttpClient) {}

  // Add a new stock
  addStock(stock: AddStockRequest): Observable<Stock> {
    return this.http.post<Stock>(`${this.apiUrl}${API_CONFIG.endpoints.stocks}`, stock);
  }

  // Update stock quantity
  updateStock(symbol: string, update: UpdateStockRequest): Observable<Stock> {
    return this.http.put<Stock>(`${this.apiUrl}${API_CONFIG.endpoints.stocks}/${symbol}`, update);
  }

  // Get all stocks
  getStocks(): Observable<Stock[]> {
    return this.http.get<Stock[]>(`${this.apiUrl}${API_CONFIG.endpoints.stocks}`);
  }

  // Get portfolio value
  getPortfolioValue(): Observable<PortfolioValue> {
    return this.http.get<PortfolioValue>(`${this.apiUrl}${API_CONFIG.endpoints.portfolioValue}`);
  }

  // Update local stocks array
  updateStocks(stocks: Stock[]): void {
    this.stocksSubject.next(stocks);
  }

  // Get current stocks value
  getCurrentStocks(): Stock[] {
    return this.stocksSubject.value;
  }
}
