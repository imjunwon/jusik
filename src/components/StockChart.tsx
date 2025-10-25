import { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { StockData } from '../types';
import { generateChartData } from '../services/stockApi';

interface StockChartProps {
  symbol: string;
  onPriceUpdate?: (price: number) => void;
}

export const StockChart = ({ symbol, onPriceUpdate }: StockChartProps) => {
  const [data, setData] = useState<StockData[]>([]);

  useEffect(() => {
    // 초기 데이터 로드
    const initialData = generateChartData(symbol, 60);
    setData(initialData);

    // 실시간 업데이트 시뮬레이션 (5초마다)
    const interval = setInterval(() => {
      setData((prevData) => {
        const newData = [...prevData];
        const lastPoint = newData[newData.length - 1];

        // 새로운 데이터 포인트 생성
        const changePercent = (Math.random() - 0.5) * 2;
        const change = lastPoint.close * (changePercent / 100);
        const newPrice = Math.round(lastPoint.close + change);

        const now = new Date();
        const newPoint: StockData = {
          time: now.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
          price: newPrice,
          open: lastPoint.close,
          high: Math.max(lastPoint.close, newPrice),
          low: Math.min(lastPoint.close, newPrice),
          close: newPrice,
          volume: Math.floor(Math.random() * 1000000 + 500000),
        };

        // 최대 100개 데이터 포인트 유지
        const updatedData = [...newData.slice(-99), newPoint];

        // 가격 업데이트 콜백
        if (onPriceUpdate) {
          onPriceUpdate(newPrice);
        }

        return updatedData;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [symbol, onPriceUpdate]);

  const currentPrice = data.length > 0 ? data[data.length - 1].close : 0;
  const previousPrice = data.length > 1 ? data[data.length - 2].close : currentPrice;
  const priceChange = currentPrice - previousPrice;
  const priceChangePercent = previousPrice ? ((priceChange / previousPrice) * 100).toFixed(2) : '0.00';
  const isPositive = priceChange >= 0;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-800">{symbol}</h2>
        <div className="flex items-baseline gap-3 mt-2">
          <span className="text-3xl font-bold text-gray-900">
            {currentPrice.toLocaleString()}원
          </span>
          <span className={`text-lg font-semibold ${isPositive ? 'text-red-600' : 'text-blue-600'}`}>
            {isPositive ? '+' : ''}{priceChange.toLocaleString()}원 ({isPositive ? '+' : ''}{priceChangePercent}%)
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 12 }}
            interval="preserveStartEnd"
          />
          <YAxis
            domain={['auto', 'auto']}
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => value.toLocaleString()}
          />
          <Tooltip
            formatter={(value: number) => [`${value.toLocaleString()}원`, '가격']}
            labelStyle={{ color: '#000' }}
          />
          <Line
            type="monotone"
            dataKey="close"
            stroke={isPositive ? '#dc2626' : '#2563eb'}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
