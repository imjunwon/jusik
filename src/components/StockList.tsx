import { useEffect, useState } from 'react';
import type { Stock } from '../types';
import { STOCK_LIST, getUpdatedStock } from '../services/stockApi';

interface StockListProps {
  onSelectStock: (stock: Stock) => void;
  selectedSymbol?: string;
}

export const StockList = ({ onSelectStock, selectedSymbol }: StockListProps) => {
  const [stocks, setStocks] = useState<Stock[]>(STOCK_LIST);

  useEffect(() => {
    // 주식 가격 업데이트 (10초마다)
    const interval = setInterval(() => {
      setStocks((prevStocks) =>
        prevStocks.map((stock) => {
          try {
            return getUpdatedStock(stock.symbol);
          } catch {
            return stock;
          }
        })
      );
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">종목 목록</h3>
      <div className="space-y-2">
        {stocks.map((stock) => {
          const isSelected = stock.symbol === selectedSymbol;
          const isPositive = stock.changePercent >= 0;

          return (
            <button
              key={stock.symbol}
              onClick={() => onSelectStock(stock)}
              className={`w-full text-left p-4 rounded-lg transition-all ${
                isSelected
                  ? 'bg-blue-50 border-2 border-blue-500'
                  : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-bold text-gray-900">{stock.name}</div>
                  <div className="text-sm text-gray-500">{stock.symbol}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">
                    {stock.currentPrice.toLocaleString()}원
                  </div>
                  <div className={`text-sm font-semibold ${isPositive ? 'text-red-600' : 'text-blue-600'}`}>
                    {isPositive ? '+' : ''}{stock.change.toLocaleString()}원 (
                    {isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
