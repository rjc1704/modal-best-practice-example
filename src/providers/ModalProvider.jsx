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
 * - 중첩 모달(모달 위의 모달) 지원
 */
export function ModalProvider({ children }) {
  /**
   * 모달 스택 (Stack) 구조
   *
   * 배열로 여러 모달을 관리합니다.
   * 각 모달은 { id, content } 형태의 객체입니다.
   *
   * 예: [
   *   { id: 1234567890, content: <FirstModal /> },
   *   { id: 1234567891, content: <SecondModal /> }
   * ]
   *
   * 가장 나중에 추가된 모달이 배열의 마지막에 위치하며,
   * 화면에서 가장 위에 표시됩니다.
   */
  const [modalStack, setModalStack] = useState([]);

  // 새로운 모달을 스택에 추가합니다.
  const openModal = (content) => {
    const newModal = {
      id: Date.now(), // 유니크한 ID 생성 (타임스탬프 사용)
      content,
    };
    setModalStack((prev) => [...prev, newModal]);
  };

  /**
   * 스택의 최상위 모달을 제거합니다.
   *
   * 모달을 닫을 때는 항상 가장 위에 있는(가장 나중에 열린) 모달만 닫힙니다.
   * slice(0, -1)은 배열의 마지막 요소를 제외한 새 배열을 반환합니다.
   */
  const closeModal = () => {
    setModalStack((prev) => prev.slice(0, -1));
  };

  /**
   * 특정 ID의 모달과 그 위에 있는 모든 모달을 제거합니다.
   *
   * @param {number} modalId - 닫고자 하는 모달의 ID
   *
   * 예: 3개의 모달이 있고 중간 모달을 닫으면, 그 위의 모달들도 함께 닫힙니다.
   */
  const closeModalById = (modalId) => {
    setModalStack((prev) => {
      const index = prev.findIndex((modal) => modal.id === modalId);
      if (index === -1) return prev;
      return prev.slice(0, index);
    });
  };

  /**
   * 모든 모달을 한 번에 닫습니다.
   */
  const closeAllModals = () => {
    setModalStack([]);
  };

  // Context에 전달할 값
  const contextValue = {
    modalStack,
    openModal,
    closeModal,
    closeModalById,
    closeAllModals,
  };

  return (
    <ModalContext.Provider value={contextValue}>
      {children}
      {/* 
        모달 스택을 순회하며 각 모달을 렌더링합니다.
        index를 사용하여 z-index를 동적으로 설정해 
        나중에 열린 모달이 위에 표시되도록 합니다.
      */}
      {modalStack.map((modal, index) => (
        <Modal
          key={modal.id}
          isOpen={true}
          onClose={closeModal}
          zIndex={index + 1}
        >
          {modal.content}
        </Modal>
      ))}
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
