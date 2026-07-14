"use client";

import Link from "next/link";
import { useModal } from "@/providers/ModalProvider";

export default function Home() {
  const { openModal, closeModal } = useModal();

  const handleOpenModal = () => {
    openModal(
      <div className="modal-dialog">
        <h2 className="modal-title">🏠 홈 페이지 모달</h2>
        <p className="modal-text">
          안녕하세요! 이것은 Context API를 사용한 전역 모달입니다.
        </p>
        <p className="modal-text">
          backdrop(어두운 배경)을 클릭하면 모달이 닫힙니다.
        </p>
        <button className="modal-button" onClick={closeModal}>
          닫기
        </button>
      </div>,
    );
  };

  return (
    <div className="page-container">
      <nav className="nav">
        <Link href="/" className="nav-link active">
          홈
        </Link>
        <Link href="/products" className="nav-link">
          상품 목록
        </Link>
        <Link href="/profile" className="nav-link">
          프로필
        </Link>
      </nav>

      <main className="main">
        <h1 className="page-title">Modal Example</h1>
        <p className="page-description">
          Context API를 활용하여 전역으로 Modal을 관리하는 예제입니다.
        </p>

        <div className="info-box">
          <h3>💡 전역 Modal 관리의 장점</h3>
          <ul>
            <li>
              각 페이지마다 모달 상태를 관리할 필요 없이, 어디서든{" "}
              <code>openModal()</code>만 호출하면 됩니다.
            </li>
            <li>Modal 컴포넌트를 매 페이지마다 선언하지 않아도 됩니다.</li>
            <li>일관된 모달 UI/UX를 유지할 수 있습니다.</li>
          </ul>
        </div>

        <div className="info-box">
          <h3>🔗 모달을 여는 두 가지 방법</h3>
          <ul>
            <li>
              <strong>상태 기반</strong>: <code>openModal(JSX)</code> 함수를
              호출합니다. 아래 파란 버튼이 이 방식입니다.
            </li>
            <li>
              <strong>URL 기반</strong>: <code>?modal=welcome</code>처럼 URL을
              이동합니다. 아래 링크는 버튼처럼 보이지만 사실{" "}
              <code>{"<Link>"}</code>입니다. 주소창을 관찰해 보세요!
            </li>
          </ul>
        </div>

        <div className="button-row">
          <button className="open-modal-btn" onClick={handleOpenModal}>
            모달 열기 (상태 기반)
          </button>
          <Link href="?modal=welcome" className="open-modal-btn" scroll={false}>
            모달 열기 (URL 기반)
          </Link>
        </div>
      </main>
    </div>
  );
}
