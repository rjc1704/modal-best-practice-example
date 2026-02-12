"use client";

import Link from "next/link";
import { useModal } from "@/providers/ModalProvider";

const products = [
  { id: 1, name: "MacBook Pro", price: "2,499,000원", emoji: "💻" },
  { id: 2, name: "iPhone 15 Pro", price: "1,550,000원", emoji: "📱" },
  { id: 3, name: "AirPods Pro", price: "359,000원", emoji: "🎧" },
];

export default function ProductsPage() {
  const { openModal, closeModal } = useModal();

  const handleProductClick = (product) => {
    openModal(
      <div className="modal-dialog">
        <div className="product-emoji">{product.emoji}</div>
        <h2 className="modal-title">{product.name}</h2>
        <p className="modal-price">{product.price}</p>
        <p className="modal-text">
          이 상품을 장바구니에 추가하시겠습니까?
        </p>
        <div className="modal-buttons">
          <button className="modal-button secondary" onClick={closeModal}>
            취소
          </button>
          <button
            className="modal-button"
            onClick={() => {
              alert(`${product.name}이(가) 장바구니에 추가되었습니다!`);
              closeModal();
            }}
          >
            장바구니 담기
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="page-container">
      <nav className="nav">
        <Link href="/" className="nav-link">
          홈
        </Link>
        <Link href="/products" className="nav-link active">
          상품 목록
        </Link>
        <Link href="/profile" className="nav-link">
          프로필
        </Link>
        <Link href="/nested" className="nav-link">
          중첩 모달
        </Link>
      </nav>

      <main className="main">
        <h1 className="page-title">상품 목록</h1>
        <p className="page-description">
          상품을 클릭하면 모달이 열립니다. 같은 useModal() 훅을 사용하여
          다른 페이지에서도 동일한 방식으로 모달을 열 수 있습니다.
        </p>

        <div className="products-grid">
          {products.map((product) => (
            <div
              key={product.id}
              className="product-card"
              onClick={() => handleProductClick(product)}
            >
              <span className="product-card-emoji">{product.emoji}</span>
              <h3 className="product-card-name">{product.name}</h3>
              <p className="product-card-price">{product.price}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

