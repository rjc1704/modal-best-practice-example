## 모달 사용 예시

###

```js
const handleAddUser = () => {
  openModal(
    <UserFormModal
      onSubmit={(data) => console.log("서버로 전송:", data)}
      closeModal={closeModal}
    />,
  );
};

const handleDelete = () => {
  openModal(
    <ConfirmModal
      title="정말 삭제하시겠습니까?"
      message="이 작업은 되돌릴 수 없습니다."
      onConfirm={() => console.log("삭제 로직 실행")}
      closeModal={closeModal}
    />,
  );
};
```
