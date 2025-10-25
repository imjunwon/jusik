import { useState } from 'react';
import { StockChart } from './components/StockChart';
import { TradingPanel } from './components/TradingPanel';
import { Portfolio } from './components/Portfolio';
import { StockList } from './components/StockList';
import type { Stock } from './types';
import { STOCK_LIST } from './services/stockApi';
import { useTradingStore } from './store/tradingStore';

function App() {
  const [selectedStock, setSelectedStock] = useState<Stock>(STOCK_LIST[0]);
  const { updatePositionPrice } = useTradingStore();

  const handleStockSelect = (stock: Stock) => {
    setSelectedStock(stock);
  };

  const handlePriceUpdate = (price: number) => {
    updatePositionPrice(selectedStock.symbol, price);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 헤더 */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold text-gray-900">
            주식 모의투자 시뮬레이터
          </h1>
          <p className="text-gray-600 mt-1">
            실시간 차트로 주식 매매를 연습해보세요
          </p>
        </div>
      </header>

      {/* 메인 컨텐츠 */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 왼쪽: 종목 목록 */}
          <div className="lg:col-span-1">
            <StockList
              onSelectStock={handleStockSelect}
              selectedSymbol={selectedStock.symbol}
            />
          </div>

          {/* 중앙: 차트 */}
          <div className="lg:col-span-2">
            <StockChart
              symbol={selectedStock.symbol}
              onPriceUpdate={handlePriceUpdate}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          {/* 왼쪽: 포트폴리오 */}
          <div className="lg:col-span-2">
            <Portfolio />
          </div>

          {/* 오른쪽: 매매 패널 */}
          <div className="lg:col-span-1">
            <TradingPanel
              symbol={selectedStock.symbol}
              name={selectedStock.name}
              currentPrice={selectedStock.currentPrice}
            />
          </div>
        </div>
      </main>

      {/* 푸터 */}
      <footer className="bg-white mt-12 border-t">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-gray-600">
          <p>주식 모의투자 시뮬레이터 - 학습 목적으로만 사용하세요</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
