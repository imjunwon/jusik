import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Portfolio, Position, Transaction, Stock } from '../types';

interface TradingState {
  portfolio: Portfolio;
  selectedStock: Stock | null;
  buyStock: (symbol: string, name: string, quantity: number, price: number) => void;
  sellStock: (symbol: string, quantity: number, price: number) => void;
  setSelectedStock: (stock: Stock | null) => void;
  updatePositionPrice: (symbol: string, currentPrice: number) => void;
}

const INITIAL_CASH = 10000000; // 초기 자본금 1000만원

export const useTradingStore = create<TradingState>()(
  persist(
    (set, get) => ({
      portfolio: {
        cash: INITIAL_CASH,
        positions: [],
        transactions: [],
        totalValue: INITIAL_CASH,
        totalProfitLoss: 0,
      },
      selectedStock: null,

      setSelectedStock: (stock) => set({ selectedStock: stock }),

      buyStock: (symbol, name, quantity, price) => {
        const totalCost = quantity * price;
        const { portfolio } = get();

        if (portfolio.cash < totalCost) {
          alert('잔고가 부족합니다.');
          return;
        }

        const newTransaction: Transaction = {
          id: Date.now().toString(),
          symbol,
          type: 'BUY',
          quantity,
          price,
          timestamp: Date.now(),
        };

        const existingPosition = portfolio.positions.find((p) => p.symbol === symbol);

        let newPositions: Position[];
        if (existingPosition) {
          const totalQuantity = existingPosition.quantity + quantity;
          const newAveragePrice =
            (existingPosition.averagePrice * existingPosition.quantity + totalCost) /
            totalQuantity;

          newPositions = portfolio.positions.map((p) =>
            p.symbol === symbol
              ? {
                  ...p,
                  quantity: totalQuantity,
                  averagePrice: newAveragePrice,
                  currentPrice: price,
                  profitLoss: (price - newAveragePrice) * totalQuantity,
                  profitLossPercent: ((price - newAveragePrice) / newAveragePrice) * 100,
                }
              : p
          );
        } else {
          newPositions = [
            ...portfolio.positions,
            {
              symbol,
              name,
              quantity,
              averagePrice: price,
              currentPrice: price,
              profitLoss: 0,
              profitLossPercent: 0,
            },
          ];
        }

        const newCash = portfolio.cash - totalCost;
        const positionsValue = newPositions.reduce(
          (sum, p) => sum + p.quantity * p.currentPrice,
          0
        );

        set({
          portfolio: {
            ...portfolio,
            cash: newCash,
            positions: newPositions,
            transactions: [...portfolio.transactions, newTransaction],
            totalValue: newCash + positionsValue,
            totalProfitLoss: newPositions.reduce((sum, p) => sum + p.profitLoss, 0),
          },
        });
      },

      sellStock: (symbol, quantity, price) => {
        const { portfolio } = get();
        const position = portfolio.positions.find((p) => p.symbol === symbol);

        if (!position || position.quantity < quantity) {
          alert('보유 수량이 부족합니다.');
          return;
        }

        const totalRevenue = quantity * price;

        const newTransaction: Transaction = {
          id: Date.now().toString(),
          symbol,
          type: 'SELL',
          quantity,
          price,
          timestamp: Date.now(),
        };

        const newPositions = portfolio.positions
          .map((p) => {
            if (p.symbol === symbol) {
              const newQuantity = p.quantity - quantity;
              if (newQuantity === 0) return null;
              return {
                ...p,
                quantity: newQuantity,
                profitLoss: (p.currentPrice - p.averagePrice) * newQuantity,
                profitLossPercent: ((p.currentPrice - p.averagePrice) / p.averagePrice) * 100,
              };
            }
            return p;
          })
          .filter((p): p is Position => p !== null);

        const newCash = portfolio.cash + totalRevenue;
        const positionsValue = newPositions.reduce(
          (sum, p) => sum + p.quantity * p.currentPrice,
          0
        );

        set({
          portfolio: {
            ...portfolio,
            cash: newCash,
            positions: newPositions,
            transactions: [...portfolio.transactions, newTransaction],
            totalValue: newCash + positionsValue,
            totalProfitLoss: newPositions.reduce((sum, p) => sum + p.profitLoss, 0),
          },
        });
      },

      updatePositionPrice: (symbol, currentPrice) => {
        const { portfolio } = get();
        const newPositions = portfolio.positions.map((p) => {
          if (p.symbol === symbol) {
            return {
              ...p,
              currentPrice,
              profitLoss: (currentPrice - p.averagePrice) * p.quantity,
              profitLossPercent: ((currentPrice - p.averagePrice) / p.averagePrice) * 100,
            };
          }
          return p;
        });

        const positionsValue = newPositions.reduce(
          (sum, p) => sum + p.quantity * p.currentPrice,
          0
        );

        set({
          portfolio: {
            ...portfolio,
            positions: newPositions,
            totalValue: portfolio.cash + positionsValue,
            totalProfitLoss: newPositions.reduce((sum, p) => sum + p.profitLoss, 0),
          },
        });
      },
    }),
    {
      name: 'trading-storage',
    }
  )
);
