"use client";

import { createContext, useContext, useState, Suspense } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Modal from "@/components/common/Modal";
import { MODAL_COMPONENTS } from "./modalRegistry";

// Modal Context 생성
const ModalContext = createContext(null);

/**
 * UrlModal (URL 기반 모달)
 *
 * URL 쿼리스트링에 따라 열리고 닫히는 모달입니다.
 * 예: /products?modal=cart&productId=1
 *
 * 💡 상태 기반 모달과 비교해 보세요
 *
 * | 구분             | 상태 기반 (useState)   | URL 기반 (?modal=...)      |
 * |-----------------|----------------------|---------------------------|
 * | 새로고침 시       | 모달 사라짐            | 모달 유지됨                 |
 * | 링크 공유         | 불가능                | 가능 (열린 화면 그대로 공유)  |
 * | 뒤로가기          | 페이지가 이동함        | 모달만 닫힘                 |
 * | 열 수 있는 내용    | 아무 JSX나 즉석에서    | 레지스트리에 등록된 모달만    |
 *
 * 이 컴포넌트에는 isOpen 같은 state가 아예 없다는 점에 주목하세요.
 * "모달이 열려 있는가?"의 정답(source of truth)이 URL이고,
 * 열림/닫힘은 URL에서 파생(derived)될 뿐입니다.
 * 그래서 모달을 열 때도 함수 호출이 아니라 <Link href="?modal=cart">처럼
 * "URL 이동"으로 엽니다.
 */
function UrlModal() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // URL에서 modal 파라미터를 읽고, 레지스트리에서 해당 컴포넌트를 찾습니다.
  // ?modal=cart → MODAL_COMPONENTS.cart → CartModal
  const modalName = searchParams.get("modal");
  const ModalComponent = modalName ? MODAL_COMPONENTS[modalName] : null;

  const closeModal = () => {
    // 모달을 "닫는다" = URL에서 modal 관련 파라미터를 제거한다
    //
    // 💡 왜 router.back()이 아닐까요?
    // 링크를 공유받아 모달이 열린 URL로 바로 진입한 사용자에게
    // back()을 실행하면 이전 사이트로 나가버립니다.
    // 그래서 modal 파라미터를 지운 URL로 push하는 것이 안전합니다.
    const params = new URLSearchParams(searchParams);
    params.delete("modal");
    params.delete("productId"); // 모달이 사용하던 부가 파라미터도 함께 정리
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return (
    <Modal isOpen={Boolean(ModalComponent)} onClose={closeModal}>
      {ModalComponent && <ModalComponent onClose={closeModal} />}
    </Modal>
  );
}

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

      {/* 방식 1: 상태 기반 모달 — openModal(JSX 내용)으로 엽니다 */}
      <Modal isOpen={isOpen} onClose={closeModal}>
        {modalContent}
      </Modal>

      {/*
        방식 2: URL 기반 모달 — <Link href="?modal=이름">으로 엽니다

        💡 Suspense로 감싸는 이유
        useSearchParams()를 사용하는 컴포넌트는 Next.js에서 반드시
        <Suspense> 경계 안에 있어야 합니다. (없으면 빌드 에러 발생)
        ModalProvider 전체를 감싸는 대신 UrlModal이라는 작은 컴포넌트로
        분리해서 이 부분만 감싸면, 나머지 페이지는 영향받지 않습니다.
      */}
      <Suspense fallback={null}>
        <UrlModal />
      </Suspense>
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
