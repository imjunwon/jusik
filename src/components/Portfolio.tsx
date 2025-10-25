import { useTradingStore } from '../store/tradingStore';

export const Portfolio = () => {
  const { portfolio } = useTradingStore();

  const totalAssets = portfolio.totalValue;
  const profitLoss = portfolio.totalProfitLoss;
  const profitLossPercent =
    totalAssets > 0 ? ((profitLoss / (totalAssets - profitLoss)) * 100).toFixed(2) : '0.00';
  const isProfit = profitLoss >= 0;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">포트폴리오</h3>

      {/* 총 자산 */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 mb-6 text-white">
        <div className="text-sm opacity-90 mb-1">총 자산</div>
        <div className="text-3xl font-bold mb-2">
          {totalAssets.toLocaleString()}원
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-lg font-semibold ${isProfit ? 'text-yellow-300' : 'text-red-300'}`}>
            {isProfit ? '+' : ''}{profitLoss.toLocaleString()}원
          </span>
          <span className={`text-sm ${isProfit ? 'text-yellow-300' : 'text-red-300'}`}>
            ({isProfit ? '+' : ''}{profitLossPercent}%)
          </span>
        </div>
      </div>

      {/* 잔고 */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">보유 현금</span>
          <span className="text-lg font-bold text-gray-900">
            {portfolio.cash.toLocaleString()}원
          </span>
        </div>
      </div>

      {/* 보유 종목 */}
      <div>
        <h4 className="text-lg font-semibold text-gray-800 mb-3">보유 종목</h4>
        {portfolio.positions.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            보유 중인 종목이 없습니다.
          </div>
        ) : (
          <div className="space-y-3">
            {portfolio.positions.map((position) => {
              const isProfitable = position.profitLoss >= 0;
              return (
                <div
                  key={position.symbol}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="font-bold text-gray-900">{position.name}</div>
                      <div className="text-sm text-gray-500">{position.symbol}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900">
                        {position.currentPrice.toLocaleString()}원
                      </div>
                      <div className={`text-sm font-semibold ${isProfitable ? 'text-red-600' : 'text-blue-600'}`}>
                        {isProfitable ? '+' : ''}{position.profitLoss.toLocaleString()}원
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div>
                      <div className="text-gray-500">보유수량</div>
                      <div className="font-semibold text-gray-900">{position.quantity}주</div>
                    </div>
                    <div>
                      <div className="text-gray-500">평균단가</div>
                      <div className="font-semibold text-gray-900">
                        {position.averagePrice.toLocaleString()}원
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-500">수익률</div>
                      <div className={`font-semibold ${isProfitable ? 'text-red-600' : 'text-blue-600'}`}>
                        {isProfitable ? '+' : ''}{position.profitLossPercent.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 거래 내역 */}
      {portfolio.transactions.length > 0 && (
        <div className="mt-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">최근 거래</h4>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {portfolio.transactions
              .slice()
              .reverse()
              .slice(0, 10)
              .map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-bold text-white ${
                        transaction.type === 'BUY' ? 'bg-red-500' : 'bg-blue-500'
                      }`}
                    >
                      {transaction.type === 'BUY' ? '매수' : '매도'}
                    </span>
                    <span className="font-medium text-gray-900">{transaction.symbol}</span>
                    <span className="text-sm text-gray-600">
                      {transaction.quantity}주 @ {transaction.price.toLocaleString()}원
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {new Date(transaction.timestamp).toLocaleString('ko-KR')}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};
