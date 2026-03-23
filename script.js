// 1. HOME 메인 화면 날짜 출력 기능
const todayDateElement = document.getElementById('today-date');
if (todayDateElement) {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const date = now.getDate();
    todayDateElement.innerText = `${year}년 ${month}월 ${date}일`;
}

// 2. Archive(식탁일기) 모달 제어 함수
function showDetail(title, comment) {
    const modalTitle = document.getElementById('modalTitle');
    const modalComment = document.getElementById('modalComment');
    const detailModal = document.getElementById('detailModal');

    if (modalTitle && modalComment && detailModal) {
        modalTitle.innerText = title;
        modalComment.innerText = comment;
        detailModal.style.display = "block";
    }
}

function closeModal() {
    const detailModal = document.getElementById('detailModal');
    if (detailModal) {
        detailModal.style.display = "none";
    }
}

// 3. 모달 이벤트 리스너 연결
const closeBtn = document.getElementById('closeModal');
if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
}

// 배경 클릭 시 닫기
window.addEventListener('click', function(event) {
    const modal = document.getElementById('detailModal');
    if (event.target == modal) {
        closeModal();
    }
});