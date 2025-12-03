"use client";

import { createContext, useContext, useState } from "react";
import Modal from "@/components/common/Modal";

// Modal Context 생성
const ModalContext = createContext(null);

/**
 * ModalProvider
 *
 * 모달 상태와 호출 함수를 전역으로 관리하는 Provider입니다.
 *
 * 💡 왜 전역으로 관리해야 할까요?
 *
 * 만약 ModalProvider 없이 각 페이지마다 모달 상태를 관리한다면:
 *
 * // ❌ 비효율적인 방식 - 매 페이지마다 반복 코드
 * function Page1() {
 *   const [isOpen, setIsOpen] = useState(false);
 *   const [modalContent, setModalContent] = useState(null);
 *
 *   return (
 *     <div>
 *       <button onClick={() => { setModalContent(<div>내용</div>); setIsOpen(true); }}>
 *         모달 열기
 *       </button>
 *       {isOpen && <Modal onClose={() => setIsOpen(false)}>{modalContent}</Modal>}
 *     </div>
 *   );
 * }
 *
 * // Page2, Page3에서도 동일한 코드 반복...
 *
 * ✅ ModalProvider를 사용하면:
 * - 모달 상태 관리 코드를 한 곳에서 처리
 * - 어느 컴포넌트에서든 openModal() 호출만으로 모달 표시 가능
 * - 코드 중복 제거 및 유지보수성 향상
 */
export function ModalProvider({ children }) {
  // 모달 열림/닫힘 상태
  const [isOpen, setIsOpen] = useState(false);

  // 모달에 표시할 컨텐츠 (React Element)
  const [modalContent, setModalContent] = useState(null);

  const openModal = (content) => {
    setModalContent(content);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    // 애니메이션 후 컨텐츠 제거 (선택사항)
    setTimeout(() => setModalContent(null), 200);
  };

  // Context에 전달할 값
  const contextValue = {
    isOpen,
    openModal,
    closeModal,
  };

  return (
    <ModalContext.Provider value={contextValue}>
      {/* 
        children과 같은 레벨에서 Modal 컴포넌트를 렌더링합니다.
        이렇게 하면 모달이 앱의 최상위에서 렌더링되어
        z-index 문제나 overflow:hidden 이슈를 피할 수 있습니다.
      */}
      {children}
      <Modal isOpen={isOpen} onClose={closeModal}>
        {modalContent}
      </Modal>
    </ModalContext.Provider>
  );
}

/**
 * useModal Hook
 *
 * 모달을 열고 닫는 함수에 접근할 수 있는 커스텀 훅입니다.
 * 아래 사용예제 참고해서 사용하세요.
 *
 * @example
 * function MyComponent() {
 *   const { openModal, closeModal } = useModal();
 *
 *   const handleClick = () => {
 *     openModal(
 *       <div>
 *         <h2>제목</h2>
 *         <p>내용</p>
 *         <button onClick={closeModal}>닫기</button>
 *       </div>
 *     );
 *   };
 *
 *   return <button onClick={handleClick}>모달 열기</button>;
 * }
 */
export function useModal() {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error("useModal은 ModalProvider 안에서 사용해야 합니다.");
  }

  return context;
}
