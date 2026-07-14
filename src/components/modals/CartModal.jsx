"use client";

import { useSearchParams } from "next/navigation";
import { products } from "@/data/products";

/**
 * CartModal (URL 기반 모달)
 *
 * URL이 ?modal=cart&productId=1 일 때 열리는 모달입니다.
 *
 * 💡 상태 기반 모달과의 차이점
 *
 * 상태 기반 모달은 openModal(<div>...</div>)처럼 JSX를 통째로 넘겨받지만,
 * URL에는 JSX를 담을 수 없고 문자열만 담을 수 있습니다.
 * 그래서 URL 기반 모달은 "어떤 상품인지"를 productId라는 문자열로 전달받고,
 * 모달 컴포넌트가 직접 useSearchParams()로 읽어서 상품을 찾습니다.
 *
 * @param {Function} onClose - 모달을 닫는 함수 (URL에서 modal 파라미터를 제거)
 */
export default function CartModal({ onClose }) {
  const searchParams = useSearchParams();

  // URL 쿼리에서 productId를 읽습니다. (문자열이므로 숫자로 변환)
  const productId = Number(searchParams.get("productId"));
  const product = products.find((p) => p.id === productId);

  // 사용자가 URL을 직접 수정해서 없는 상품 id로 들어올 수도 있으므로
  // URL 기반 모달은 "잘못된 파라미터" 처리가 꼭 필요합니다.
  if (!product) {
    return (
      <div className="modal-dialog">
        <h2 className="modal-title">상품을 찾을 수 없습니다</h2>
        <p className="modal-text">URL의 productId 값을 확인해 주세요.</p>
        <button className="modal-button" onClick={onClose}>
          닫기
        </button>
      </div>
    );
  }

  return (
    <div className="modal-dialog">
      <div className="product-emoji">{product.emoji}</div>
      <h2 className="modal-title">{product.name}</h2>
      <p className="modal-price">{product.price}</p>
      <p className="modal-text">이 상품을 장바구니에 추가하시겠습니까?</p>
      <div className="modal-buttons">
        <button className="modal-button secondary" onClick={onClose}>
          취소
        </button>
        <button
          className="modal-button"
          onClick={() => {
            alert(`${product.name}이(가) 장바구니에 추가되었습니다!`);
            onClose();
          }}
        >
          장바구니 담기
        </button>
      </div>
    </div>
  );
}
