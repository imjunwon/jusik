import type { StockData, Stock } from '../types';

// 실제 API를 사용할 경우 여기에 API 키를 입력하세요
// const API_KEY = 'YOUR_API_KEY';

// 시뮬레이션용 주식 목록
export const STOCK_LIST: Stock[] = [
  {
    symbol: 'SAMSUNG',
    name: '삼성전자',
    currentPrice: 70000,
    change: 0,
    changePercent: 0,
  },
  {
    symbol: 'SK',
    name: 'SK하이닉스',
    currentPrice: 130000,
    change: 0,
    changePercent: 0,
  },
  {
    symbol: 'NAVER',
    name: '네이버',
    currentPrice: 220000,
    change: 0,
    changePercent: 0,
  },
  {
    symbol: 'KAKAO',
    name: '카카오',
    currentPrice: 50000,
    change: 0,
    changePercent: 0,
  },
  {
    symbol: 'LG',
    name: 'LG에너지솔루션',
    currentPrice: 450000,
    change: 0,
    changePercent: 0,
  },
];

// 실시간 가격 변동 시뮬레이션
let stockPrices: { [key: string]: number } = {};
STOCK_LIST.forEach((stock) => {
  stockPrices[stock.symbol] = stock.currentPrice;
});

export const getStockPrice = (symbol: string): number => {
  if (!stockPrices[symbol]) {
    const stock = STOCK_LIST.find((s) => s.symbol === symbol);
    stockPrices[symbol] = stock?.currentPrice || 0;
  }
  return stockPrices[symbol];
};

export const updateStockPrice = (symbol: string): number => {
  const currentPrice = stockPrices[symbol];
  // -2% ~ +2% 범위에서 랜덤하게 변동
  const changePercent = (Math.random() - 0.5) * 4;
  const change = currentPrice * (changePercent / 100);
  const newPrice = Math.round(currentPrice + change);
  stockPrices[symbol] = newPrice;
  return newPrice;
};

// 차트 데이터 생성 (실시간 시뮬레이션)
export const generateChartData = (symbol: string, minutes: number = 60): StockData[] => {
  const data: StockData[] = [];
  const basePrice = getStockPrice(symbol);
  let currentPrice = basePrice;

  const now = new Date();

  for (let i = minutes; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60000);
    const changePercent = (Math.random() - 0.5) * 3;
    const change = currentPrice * (changePercent / 100);

    const open = currentPrice;
    const close = Math.round(currentPrice + change);
    const high = Math.round(Math.max(open, close) * (1 + Math.random() * 0.01));
    const low = Math.round(Math.min(open, close) * (1 - Math.random() * 0.01));
    const volume = Math.floor(Math.random() * 1000000 + 500000);

    data.push({
      time: time.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
      price: close,
      open,
      high,
      low,
      close,
      volume,
    });

    currentPrice = close;
  }

  // 마지막 가격을 저장
  stockPrices[symbol] = currentPrice;

  return data;
};

// 실시간 주식 정보 업데이트
export const getUpdatedStock = (symbol: string): Stock => {
  const stock = STOCK_LIST.find((s) => s.symbol === symbol);
  if (!stock) throw new Error('Stock not found');

  const newPrice = updateStockPrice(symbol);
  const change = newPrice - stock.currentPrice;
  const changePercent = (change / stock.currentPrice) * 100;

  return {
    ...stock,
    currentPrice: newPrice,
    change,
    changePercent,
  };
};

// Alpha Vantage API를 사용하는 경우 (실제 API 사용시)
/*
export const fetchRealTimeData = async (symbol: string) => {
  try {
    const response = await axios.get(
      `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=${symbol}&interval=1min&apikey=${API_KEY}`
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching stock data:', error);
    throw error;
  }
};
*/
