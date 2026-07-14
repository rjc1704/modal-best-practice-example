/**
 * 상품 데이터
 *
 * 원래는 products 페이지 안에 있던 데이터입니다.
 * URL 기반 모달(CartModal)에서도 productId로 상품을 찾아야 하므로
 * 여러 곳에서 import할 수 있도록 별도 파일로 분리했습니다.
 */
export const products = [
  { id: 1, name: "MacBook Pro", price: "2,499,000원", emoji: "💻" },
  { id: 2, name: "iPhone 15 Pro", price: "1,550,000원", emoji: "📱" },
  { id: 3, name: "AirPods Pro", price: "359,000원", emoji: "🎧" },
];
