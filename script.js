
// Khi trang tải xong
window.onload = function() {
  alert("Chào mừng bạn đến với website Nhóm 3 - K13CTC2!");
};

// Hiển thị thông tin thành viên khi click
function showInfo(memberId) {
  if (memberId === "member1") {
    alert("Nguyễn Ngọc Minh - Sở trường: Frontend, Nhiệm vụ: Thiết kế giao diện");
  } else if (memberId === "member2") {
    alert("Đào Trọng Nghĩa - Sở trường: Backend, Nhiệm vụ: Xử lý dữ liệu");
     else if (memberId === "member2") {
    alert("Hà Như Khánh - Sở trường: Database Designer, Nhiệm vụ: Thiết kế dữ liệu");
  } else {
    alert("Lưu Đức Bách - Sở trường: Content Manager: Tạo ý tưởng");
  }
  
}

// Thêm hiệu ứng cho header khi cuộn
window.addEventListener("scroll", function() {
  const header = document.querySelector("header");
  header.classList.toggle("scrolled", window.scrollY > 50);
});
