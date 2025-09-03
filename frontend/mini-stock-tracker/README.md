# Mini Stock Tracker

A modern Angular application for tracking stock investments with real-time portfolio value calculations.

## Features

- **Add Stocks**: Add new stock purchases with symbol, quantity, and price
- **Update Holdings**: Edit stock quantities with inline editing
- **Portfolio Overview**: View all holdings with computed average buy prices and total invested amounts
- **Live Portfolio Value**: Real-time portfolio value calculation using mock market prices
- **Responsive Design**: Modern, mobile-friendly interface

## Technology Stack

- **Angular 20.2.0** - Latest version with standalone components
- **TypeScript** - Type-safe development
- **SCSS** - Enhanced styling capabilities
- **RxJS** - Reactive programming for API calls
- **Angular Signals** - Modern state management

## API Endpoints

The application communicates with a .NET Core backend API:

- `POST /api/stocks` - Add a new stock
- `PUT /api/stocks/{symbol}` - Update stock quantity
- `GET /api/stocks` - Get all stocks with computed fields
- `GET /api/portfolio/value` - Get total portfolio value

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Open Browser**
   Navigate to `http://localhost:4200`

## Backend Setup

Make sure your .NET Core backend is running on `http://localhost:5000` with the following endpoints:

- `POST /api/stocks` - Add a new stock
- `PUT /api/stocks/{symbol}` - Update stock quantity  
- `GET /api/stocks` - Get all stocks
- `GET /api/portfolio/value` - Get portfolio value

### Troubleshooting

If you see "Failed to load stocks" or connection errors:

1. **Check Backend Status**: Ensure your .NET Core API is running on port 5000
2. **CORS Configuration**: Make sure your backend allows CORS from `http://localhost:4200`
3. **API Endpoints**: Verify the endpoints match exactly (case-sensitive)
4. **Port Configuration**: If your backend runs on a different port, update `src/app/config/api.config.ts`

### CORS Setup for .NET Core

Add this to your `Program.cs` or `Startup.cs`:

```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// In the pipeline
app.UseCors("AllowAngularApp");
```

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── add-stock/          # Add new stock form
│   │   ├── stock-list/         # Stock portfolio table
│   │   └── portfolio-value/    # Portfolio value display
│   ├── models/
│   │   └── stock.model.ts      # TypeScript interfaces
│   ├── pages/
│   │   └── dashboard/          # Main dashboard page
│   ├── services/
│   │   └── stock.service.ts    # API communication
│   └── app.config.ts           # App configuration
```

## Mock Market Prices

The backend uses mock market prices for portfolio calculations:
- AAPL: $180
- MSFT: $320
- GOOG: $2700
- Others: $100

## Development

- **Build**: `npm run build`
- **Test**: `npm test`
- **Lint**: Built-in Angular linting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)