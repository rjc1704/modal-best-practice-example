"use client";

export default function Modal({ isOpen, onClose, children, zIndex = 1000 }) {
  // 모달이 닫힌 상태면 아무것도 렌더링하지 않음
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    // 클릭된 요소가 backdrop 자체일 때만 모달 닫기
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="modal-backdrop" 
      onClick={handleBackdropClick}
      style={{ zIndex }}
    >
      <div className="modal-content">{children}</div>
    </div>
  );
}
