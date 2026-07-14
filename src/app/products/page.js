"use client";

import Link from "next/link";
import { useModal } from "@/providers/ModalProvider";
import { products } from "@/data/products";

export default function ProductsPage() {
  const { openModal, closeModal } = useModal();

  /**
   * 방식 1: 상태 기반 모달
   *
   * openModal()에 JSX를 직접 넘겨서 엽니다.
   * 자유도가 높지만, 새로고침하면 모달이 사라지고
   * "모달이 열린 화면"을 링크로 공유할 수 없습니다.
   */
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
      </nav>

      <main className="main">
        <h1 className="page-title">상품 목록</h1>
        <p className="page-description">
          같은 모달을 두 가지 방식으로 열어보고 차이를 비교해 보세요.
        </p>

        <section className="section">
          <h2 className="section-title">1️⃣ 상태 기반 모달</h2>
          <p className="page-description">
            카드를 클릭하면 <code>openModal(JSX)</code>를 호출합니다. 모달의
            열림/닫힘이 <code>useState</code>로 관리되므로 URL은 변하지
            않습니다.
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
        </section>

        <section className="section">
          <h2 className="section-title">2️⃣ URL 기반 모달</h2>
          <p className="page-description">
            카드가 <code>{"<Link href=\"?modal=cart&productId=1\">"}</code>
            입니다. 클릭하면 URL이 바뀌고, ModalProvider의 UrlModal이 URL을
            읽어서 모달을 렌더링합니다. 훅 호출이 전혀 없다는 점에 주목하세요!
          </p>
          <div className="products-grid">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`?modal=cart&productId=${product.id}`}
                className="product-card"
                scroll={false}
              >
                <span className="product-card-emoji">{product.emoji}</span>
                <h3 className="product-card-name">{product.name}</h3>
                <p className="product-card-price">{product.price}</p>
              </Link>
            ))}
          </div>
        </section>

        <div className="info-box">
          <h3>🧪 직접 실험해 보세요</h3>
          <ul>
            <li>
              모달을 연 상태에서 <strong>새로고침</strong> — 상태 기반은
              사라지고, URL 기반은 유지됩니다.
            </li>
            <li>
              URL 기반 모달을 연 뒤 <strong>브라우저 뒤로가기</strong> —
              페이지 이동 없이 모달만 닫힙니다.
            </li>
            <li>
              URL 기반 모달이 열린 상태의 <strong>주소를 복사해서 새
              탭에 붙여넣기</strong> — 모달이 열린 화면 그대로 공유됩니다.
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
