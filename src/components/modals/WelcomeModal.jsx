"use client";

/**
 * WelcomeModal (URL 기반 모달)
 *
 * URL이 ?modal=welcome 일 때 열리는 모달입니다.
 * CartModal과 달리 추가 파라미터가 필요 없는 가장 단순한 형태입니다.
 *
 * 💡 이 모달은 어느 페이지에서든 열 수 있습니다.
 * UrlModal이 ModalProvider(앱 최상위)에서 렌더링되기 때문에
 * /?modal=welcome, /products?modal=welcome 모두 동작합니다.
 */
export default function WelcomeModal({ onClose }) {
  return (
    <div className="modal-dialog">
      <h2 className="modal-title">👋 환영합니다!</h2>
      <p className="modal-text">
        이 모달은 <code>useState</code>가 아니라 URL(
        <code>?modal=welcome</code>)에 의해 열렸습니다.
      </p>
      <p className="modal-text">
        새로고침을 해보세요. 모달이 그대로 유지됩니다! 브라우저 뒤로가기를
        누르면 모달만 닫힙니다.
      </p>
      <button className="modal-button" onClick={onClose}>
        닫기
      </button>
    </div>
  );
}
