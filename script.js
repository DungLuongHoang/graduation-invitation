
/* =========================================
   1. CẤU HÌNH WEBSITE
========================================= */

// Đổi tên file nhạc tại đây
const MUSIC_FILE = "assets/On-On.mp3";

// Danh sách khách mời
// Key dùng để tạo link riêng
// Value là tên hiển thị trên thiệp

const GUESTS = {
    "bich-ngoc": "Bích Ngọc",
    "vinh-le": "Vinh Lê",
    "kim-anh": "Kim Anh",
    "thanh-loan": "Thanh Loan",
    "trong-phuc": "Trọng Phúc",
    "yen-vy": "Yến Vy",
    "ly-han": "Lý Hân",
    "mai-tan": "Mai Tân",
    "ngoc-huyen": "Ngọc Huyền",
    "ngoc-han": "Ngọc Hân",
    "kim-ngan": "Kim Ngân",
    "tien-khoi": "Tiến Khôi",
    "hong-phat": "Hồng Phát",
    "thao-vy": "Thảo Vy",
    "ngoc-thuy": "Ngọc Thúy"
};

// Khi có khách mới, thêm theo mẫu:
// "ten-duong-dan": "Tên hiển thị",


/* =========================================
   2. LẤY TÊN KHÁCH MỜI
========================================= */

const params = new URLSearchParams(window.location.search);

const guestId = params.get("to");

const guestName = GUESTS[guestId] || "Bạn thân mến";

document.getElementById("guest-name").textContent = guestName;


/* =========================================
   3. CẤU HÌNH NHẠC
========================================= */

const music = document.getElementById("background-music");
const musicButton = document.getElementById("music-button");

music.src = MUSIC_FILE;

musicButton.addEventListener("click", async function () {

    if (music.paused) {

        try {
            await music.play();

            musicButton.textContent =
                "♫ Tắt nhạc nè bạn";

        } catch (error) {

            musicButton.textContent =
                "♫ Không phát được nhạc";

            console.error("Music error:", error);
        }

    } else {

        music.pause();

        musicButton.textContent =
            "♫ Mở nhạc nghe cho vui nè bạn";
    }

});


/* =========================================
   4. ĐIỀU HƯỚNG 3 TRANG
========================================= */

const pages = [
    document.getElementById("page-1"),
    document.getElementById("page-2"),
    document.getElementById("page-3")
];

const navigation = document.getElementById("page-navigation");

const backButton = document.getElementById("back-button");
const nextButton = document.getElementById("next-button");

const pageIndicator = document.getElementById("page-indicator");

let currentPage = 0;


// Hiển thị trang được chọn
function showPage(pageIndex) {

    if (pageIndex < 0 || pageIndex >= pages.length) {
        return;
    }

    currentPage = pageIndex;

    pages.forEach(function (page, index) {

        if (index === currentPage) {
            page.classList.remove("hidden");
        } else {
            page.classList.add("hidden");
        }

    });

    // Chỉ hiện thanh điều hướng ở trang 2 và trang 3
    if (currentPage === 0) {
        navigation.classList.add("hidden");
    } else {
        navigation.classList.remove("hidden");
    }

    // Cập nhật số trang
    pageIndicator.textContent =
        `${currentPage + 1} / ${pages.length}`;

    // Khóa nút khi ở trang đầu hoặc cuối
    backButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage === pages.length - 1;

    // Cuộn về đầu trang
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// Nút mở thiệp
document.getElementById("open-button")
    .addEventListener("click", function () {

        showPage(1);

    });


// Nút quay lại
backButton.addEventListener("click", function () {

    showPage(currentPage - 1);

});


// Nút tiếp theo
nextButton.addEventListener("click", function () {

    showPage(currentPage + 1);

});


// Nút xem chỗ gửi xe
document.getElementById("parking-button")
    .addEventListener("click", function () {

        showPage(2);

    });


/* =========================================
   5. ẨN ẢNH NẾU CHƯA CÓ FILE
========================================= */

document.querySelectorAll("img").forEach(function (image) {

    image.addEventListener("error", function () {

        image.style.display = "none";

    });

});

/* =========================================
6. MÀN HÌNH CHÀO NÓN TỐT NGHIỆP
========================================= */

const introScreen = document.getElementById("intro-screen");
const introButton = document.getElementById("intro-button");

if (introScreen && introButton) {
    introButton.addEventListener("click", async function () {
        // Làm mờ màn hình chào để lộ ra Trang 1
        introScreen.classList.add("fade-out");

        // Tiện tay bật luôn nhạc nền nếu đang tắt
        if (music && music.paused) {
            try {
                await music.play();
                musicButton.textContent = "♫ Tắt nhạc nè bạn";
            } catch (error) {
                // Nếu trình duyệt chặn hoặc chưa có file nhạc thì bỏ qua nhẹ nhàng
            }
        }
    });
}
