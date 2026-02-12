"use client";

import Link from "next/link";
import { useModal } from "@/providers/ModalProvider";

export default function NestedModalPage() {
  const { openModal, closeModal, closeAllModals } = useModal();

  /**
   * 첫 번째 모달 열기
   */
  const handleOpenFirstModal = () => {
    openModal(<FirstModalContent />);
  };

  /**
   * 첫 번째 모달의 내용
   */
  function FirstModalContent() {
    const handleOpenSecondModal = () => {
      openModal(<SecondModalContent />);
    };

    return (
      <div className="modal-dialog">
        <h2 className="modal-title">🎯 첫 번째 모달</h2>
        <p className="modal-text">
          이것은 첫 번째 모달입니다. 아래 버튼을 눌러 두 번째 모달을 열어보세요!
        </p>
        <p className="modal-text" style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>
          💡 Tip: backdrop(어두운 배경)을 클릭하면 최상위 모달만 닫힙니다.
        </p>
        <div className="modal-buttons">
          <button className="modal-button secondary" onClick={closeModal}>
            닫기
          </button>
          <button className="modal-button" onClick={handleOpenSecondModal}>
            두 번째 모달 열기 →
          </button>
        </div>
      </div>
    );
  }

  /**
   * 두 번째 모달의 내용
   */
  function SecondModalContent() {
    const handleOpenThirdModal = () => {
      openModal(<ThirdModalContent />);
    };

    return (
      <div className="modal-dialog">
        <h2 className="modal-title">🚀 두 번째 모달</h2>
        <p className="modal-text">
          첫 번째 모달 위에 두 번째 모달이 열렸습니다! 
        </p>
        <p className="modal-text">
          계속해서 세 번째 모달을 열 수 있습니다.
        </p>
        <div className="info-box warning" style={{ marginTop: "1rem", padding: "0.75rem" }}>
          <p style={{ margin: 0, fontSize: "0.875rem" }}>
            각 모달은 독립적인 z-index를 가지며, 스택 구조로 관리됩니다.
          </p>
        </div>
        <div className="modal-buttons">
          <button className="modal-button secondary" onClick={closeModal}>
            닫기
          </button>
          <button className="modal-button" onClick={handleOpenThirdModal}>
            세 번째 모달 열기 →
          </button>
        </div>
      </div>
    );
  }

  /**
   * 세 번째 모달의 내용
   */
  function ThirdModalContent() {
    return (
      <div className="modal-dialog">
        <h2 className="modal-title">✨ 세 번째 모달</h2>
        <p className="modal-text">
          세 번째 모달까지 성공적으로 열렸습니다! 🎉
        </p>
        <p className="modal-text" style={{ fontSize: "0.875rem" }}>
          이론상 무한대로 모달을 중첩할 수 있지만, 
          UX 관점에서 2-3개 이상은 권장하지 않습니다.
        </p>
        <div className="modal-buttons">
          <button className="modal-button secondary" onClick={closeModal}>
            이 모달만 닫기
          </button>
          <button className="modal-button danger" onClick={closeAllModals}>
            모든 모달 닫기
          </button>
        </div>
      </div>
    );
  }

  /**
   * 폼 제출 예제 - 실무에서 자주 사용되는 패턴
   */
  const handleOpenFormExample = () => {
    openModal(<FormModalContent />);
  };

  function FormModalContent() {
    const handleSubmit = (e) => {
      e.preventDefault();
      // 확인 모달 열기
      openModal(<ConfirmModalContent />);
    };

    return (
      <div className="modal-dialog">
        <h2 className="modal-title">📝 정보 입력</h2>
        <form className="modal-form" onSubmit={handleSubmit}>
          <label className="form-label">
            이름
            <input 
              type="text" 
              className="form-input" 
              placeholder="이름을 입력하세요"
              required
            />
          </label>
          <label className="form-label">
            이메일
            <input 
              type="email" 
              className="form-input" 
              placeholder="email@example.com"
              required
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
              제출
            </button>
          </div>
        </form>
      </div>
    );
  }

  function ConfirmModalContent() {
    const handleConfirm = () => {
      // 모든 모달 닫고 성공 메시지 표시
      closeAllModals();
      // 실제로는 여기서 API 호출 등을 수행
      setTimeout(() => {
        alert("✅ 정보가 성공적으로 저장되었습니다!");
      }, 100);
    };

    return (
      <div className="modal-dialog">
        <h2 className="modal-title">⚠️ 확인</h2>
        <p className="modal-text">
          입력하신 정보를 저장하시겠습니까?
        </p>
        <p className="modal-text" style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>
          저장 후에는 수정할 수 없습니다.
        </p>
        <div className="modal-buttons">
          <button className="modal-button secondary" onClick={closeModal}>
            돌아가기
          </button>
          <button className="modal-button" onClick={handleConfirm}>
            확인
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <nav className="nav">
        <Link href="/" className="nav-link">
          홈
        </Link>
        <Link href="/products" className="nav-link">
          상품 목록
        </Link>
        <Link href="/profile" className="nav-link">
          프로필
        </Link>
        <Link href="/nested" className="nav-link active">
          중첩 모달
        </Link>
      </nav>

      <main className="main">
        <h1 className="page-title">🎭 중첩 모달 (Nested Modal)</h1>
        <p className="page-description">
          모달 위에 또 다른 모달을 띄울 수 있는 중첩 모달 예제입니다.
        </p>

        <div className="info-box">
          <h3>💡 중첩 모달의 동작 방식</h3>
          <ul>
            <li>
              <strong>스택(Stack) 구조:</strong> 모달들이 배열로 관리되며, 
              나중에 열린 모달이 위에 표시됩니다.
            </li>
            <li>
              <strong>독립적인 z-index:</strong> 각 모달은 자동으로 증가하는 
              z-index를 가져 겹침 없이 표시됩니다.
            </li>
            <li>
              <strong>스마트 닫기:</strong> <code>closeModal()</code>은 최상위 모달만 닫고,
              <code>closeAllModals()</code>로 모든 모달을 한 번에 닫을 수 있습니다.
            </li>
            <li>
              <strong>백드롭 클릭:</strong> 어두운 배경을 클릭하면 
              가장 위에 있는 모달만 닫힙니다.
            </li>
          </ul>
        </div>

        <div className="info-box warning">
          <h3>⚠️ 실무 사용 시 주의사항</h3>
          <ul>
            <li>
              <strong>UX 고려:</strong> 3개 이상의 모달 중첩은 사용자 경험을 
              해칠 수 있습니다. 가능한 2단계까지만 사용하세요.
            </li>
            <li>
              <strong>적절한 사용 케이스:</strong> 폼 제출 → 확인 모달, 
              상세보기 → 이미지 확대 등이 적절한 사용 예입니다.
            </li>
            <li>
              <strong>대안 고려:</strong> 복잡한 플로우는 모달 중첩 대신 
              스텝 형태의 단일 모달이나 별도 페이지를 고려하세요.
            </li>
          </ul>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "300px" }}>
          <button className="open-modal-btn" onClick={handleOpenFirstModal}>
            🎯 기본 중첩 모달 예제
          </button>
          <button 
            className="open-modal-btn" 
            onClick={handleOpenFormExample}
            style={{ background: "#10b981" }}
          >
            📝 폼 제출 예제 (실무 패턴)
          </button>
        </div>

        <div style={{ marginTop: "3rem", padding: "1.5rem", background: "var(--card-bg)", borderRadius: "0.75rem", border: "1px solid var(--border-color)" }}>
          <h3 style={{ marginBottom: "1rem", fontSize: "1.125rem", fontWeight: "600" }}>
            📚 코드 사용 예제
          </h3>
          <pre style={{ 
            background: "var(--background)", 
            padding: "1rem", 
            borderRadius: "0.5rem", 
            overflow: "auto",
            fontSize: "0.875rem",
            lineHeight: "1.6"
          }}>
{`function MyComponent() {
  const { openModal, closeModal } = useModal();

  const handleClick = () => {
    openModal(
      <div className="modal-dialog">
        <h2>첫 번째 모달</h2>
        <button onClick={() => {
          openModal(<div>두 번째 모달</div>);
        }}>
          중첩 모달 열기
        </button>
        <button onClick={closeModal}>닫기</button>
      </div>
    );
  };

  return <button onClick={handleClick}>열기</button>;
}`}
          </pre>
        </div>
      </main>
    </div>
  );
}
