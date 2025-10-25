import { useState } from 'react';
import { useTradingStore } from '../store/tradingStore';

interface TradingPanelProps {
  symbol: string;
  name: string;
  currentPrice: number;
}

export const TradingPanel = ({ symbol, name, currentPrice }: TradingPanelProps) => {
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const { buyStock, sellStock, portfolio } = useTradingStore();

  const position = portfolio.positions.find((p) => p.symbol === symbol);
  const totalCost = quantity * currentPrice;
  const canBuy = portfolio.cash >= totalCost;
  const canSell = position && position.quantity >= quantity;

  const handleBuy = () => {
    if (!canBuy) {
      alert('잔고가 부족합니다.');
      return;
    }
    buyStock(symbol, name, quantity, currentPrice);
    setQuantity(1);
    alert(`${name} ${quantity}주를 ${currentPrice.toLocaleString()}원에 매수했습니다.`);
  };

  const handleSell = () => {
    if (!canSell) {
      alert('보유 수량이 부족합니다.');
      return;
    }
    sellStock(symbol, quantity, currentPrice);
    setQuantity(1);
    alert(`${name} ${quantity}주를 ${currentPrice.toLocaleString()}원에 매도했습니다.`);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">매매 주문</h3>

      {/* 탭 */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('buy')}
          className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-colors ${
            activeTab === 'buy'
              ? 'bg-red-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          매수
        </button>
        <button
          onClick={() => setActiveTab('sell')}
          className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-colors ${
            activeTab === 'sell'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          매도
        </button>
      </div>

      {/* 정보 표시 */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">현재가</span>
          <span className="text-lg font-bold text-gray-900">
            {currentPrice.toLocaleString()}원
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600">보유 잔고</span>
          <span className="text-lg font-semibold text-gray-900">
            {portfolio.cash.toLocaleString()}원
          </span>
        </div>
        {position && (
          <div className="flex justify-between items-center">
            <span className="text-gray-600">보유 수량</span>
            <span className="text-lg font-semibold text-gray-900">
              {position.quantity}주
            </span>
          </div>
        )}
      </div>

      {/* 수량 입력 */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          수량
        </label>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <div className="flex gap-2 mt-2">
          {[10, 50, 100].map((amount) => (
            <button
              key={amount}
              onClick={() => setQuantity(amount)}
              className="flex-1 py-2 px-3 bg-gray-100 hover:bg-gray-200 rounded text-sm font-medium text-gray-700 transition-colors"
            >
              {amount}주
            </button>
          ))}
        </div>
      </div>

      {/* 총 금액 */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-gray-600 font-medium">
            {activeTab === 'buy' ? '총 매수 금액' : '총 매도 금액'}
          </span>
          <span className="text-xl font-bold text-gray-900">
            {totalCost.toLocaleString()}원
          </span>
        </div>
      </div>

      {/* 주문 버튼 */}
      {activeTab === 'buy' ? (
        <button
          onClick={handleBuy}
          disabled={!canBuy}
          className={`w-full py-4 rounded-lg font-bold text-white text-lg transition-colors ${
            canBuy
              ? 'bg-red-600 hover:bg-red-700'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          {canBuy ? '매수하기' : '잔고 부족'}
        </button>
      ) : (
        <button
          onClick={handleSell}
          disabled={!canSell}
          className={`w-full py-4 rounded-lg font-bold text-white text-lg transition-colors ${
            canSell
              ? 'bg-blue-600 hover:bg-blue-700'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          {canSell ? '매도하기' : '보유 수량 부족'}
        </button>
      )}
    </div>
  );
};
