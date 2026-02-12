"use client";

import Link from "next/link";
import { useModal } from "@/providers/ModalProvider";

export default function ProfilePage() {
  const { openModal, closeModal } = useModal();

  const handleEditProfile = () => {
    openModal(
      <div className="modal-dialog">
        <h2 className="modal-title">✏️ 프로필 수정</h2>
        <form
          className="modal-form"
          onSubmit={(e) => {
            e.preventDefault();
            alert("프로필이 저장되었습니다!");
            closeModal();
          }}
        >
          <label className="form-label">
            이름
            <input type="text" className="form-input" defaultValue="홍길동" />
          </label>
          <label className="form-label">
            이메일
            <input
              type="email"
              className="form-input"
              defaultValue="hong@example.com"
            />
          </label>
          <div className="modal-buttons">
            <button
              type="button"
              className="modal-button secondary"
              onClick={closeModal}
            >
              취소
            </button>
            <button type="submit" className="modal-button">
              저장
            </button>
          </div>
        </form>
      </div>,
    );
  };

  const handleLogout = () => {
    openModal(
      <div className="modal-dialog">
        <h2 className="modal-title">⚠️ 로그아웃</h2>
        <p className="modal-text">정말 로그아웃 하시겠습니까?</p>
        <div className="modal-buttons">
          <button className="modal-button secondary" onClick={closeModal}>
            취소
          </button>
          <button
            className="modal-button danger"
            onClick={() => {
              alert("로그아웃 되었습니다!");
              closeModal();
            }}
          >
            로그아웃
          </button>
        </div>
      </div>,
    );
  };

  return (
    <div className="page-container">
      <nav className="nav">
        <Link href="/" className="nav-link">
          홈
        </Link>
        <Link href="/products" className="nav-link">
          상품 목록
        </Link>
        <Link href="/profile" className="nav-link active">
          프로필
        </Link>
        <Link href="/nested" className="nav-link">
          중첩 모달
        </Link>
      </nav>

      <main className="main">
        <h1 className="page-title">프로필</h1>
        <p className="page-description">
          여기서도 같은 useModal() 훅으로 다양한 형태의 모달을 열 수 있습니다.
        </p>

        <div className="profile-card">
          <div className="profile-avatar">👤</div>
          <div className="profile-info">
            <h2 className="profile-name">홍길동</h2>
            <p className="profile-email">hong@example.com</p>
          </div>
        </div>

        <div className="profile-actions">
          <button className="open-modal-btn" onClick={handleEditProfile}>
            프로필 수정
          </button>
          <button className="open-modal-btn danger" onClick={handleLogout}>
            로그아웃
          </button>
        </div>

        <div className="info-box warning">
          <h3>⚠️ e.stopPropagation()을 피해야 하는 이유</h3>
          <p>
            모달 컨텐츠 클릭 시 닫히지 않도록 하려면{" "}
            <code>e.stopPropagation()</code>을 쓰고 싶을 수 있습니다. 하지만
            실무에서는 권장되지 않습니다:
          </p>
          <ul>
            <li>
              <strong>사용자 분석 방해:</strong> Google Analytics 등의 분석
              도구는 document 레벨에서 클릭 이벤트를 수집합니다.
              stopPropagation()은 이를 막아 데이터 수집을 방해합니다.
            </li>
            <li>
              <strong>예상치 못한 버그:</strong> 다른 전역 이벤트
              리스너들(키보드 단축키, 접근성 도구 등)이 동작하지 않을 수
              있습니다.
            </li>
          </ul>
          <p>
            대신 <code>e.target === e.currentTarget</code> 조건을 사용하면
            이벤트 버블링을 유지하면서도 원하는 동작을 구현할 수 있습니다.
          </p>
        </div>
      </main>
    </div>
  );
}
