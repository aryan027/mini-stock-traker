export interface Stock {
  symbol: string;
  quantity: number;
  price: number;
  averageBuyPrice?: number;
  totalInvested?: number;
  currentValue?: number;
}

export interface AddStockRequest {
  symbol: string;
  quantity: number;
  price: number;
}

export interface UpdateStockRequest {
  quantity: number;
}

export interface PortfolioValue {
  totalValue: number;
}
