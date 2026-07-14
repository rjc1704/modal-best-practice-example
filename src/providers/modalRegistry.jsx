import CartModal from "@/components/modals/CartModal";
import WelcomeModal from "@/components/modals/WelcomeModal";

/**
 * 모달 레지스트리
 *
 * URL의 modal 파라미터 값(문자열)과 실제 모달 컴포넌트를 연결하는 표입니다.
 *
 * 💡 왜 이런 표가 필요할까요?
 *
 * 상태 기반 모달은 openModal(<div>...</div>)처럼 JSX를 직접 넘길 수 있지만,
 * URL에는 문자열만 담을 수 있습니다.
 * 그래서 "cart"라는 이름을 보고 CartModal 컴포넌트를 찾아주는
 * 매핑(이름 → 컴포넌트)이 필요합니다.
 *
 * 새 URL 기반 모달을 추가하려면:
 * 1. 모달 컴포넌트를 만들고 (src/components/modals/)
 * 2. 아래 표에 "이름: 컴포넌트" 한 줄을 추가하면 됩니다.
 * 3. 이제 ?modal=이름 으로 어디서든 열 수 있습니다.
 */
export const MODAL_COMPONENTS = {
  cart: CartModal,
  welcome: WelcomeModal,
};
