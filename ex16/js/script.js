const formViec = document.getElementById("form-viec");
const nhapViec = document.getElementById("nhap-viec");
const danhSachEl = document.getElementById("danh-sach");
const thongKeEl = document.getElementById("thong-ke");

let danhSachViec = [
    { ten: "Đọc chương HTML5 cơ bản", done: true },
    { ten: "Làm bài tập CSS Grid", done: false },
    { ten: "Quay video OBS nộp bài", done: false }
];

function ketXuat() {
    danhSachEl.innerHTML = "";

    danhSachViec.forEach(function (viec, index) {
        const li = document.createElement("li");
        if (viec.done) {
            li.classList.add("done");
        }

        const chonDiv = document.createElement("div");
        chonDiv.className = "viec-chon";
        chonDiv.addEventListener("click", function () {
            danhSachViec[index].done = !danhSachViec[index].done;
            ketXuat();
        });

        const oKiem = document.createElement("span");
        oKiem.className = "o-kiem";
        oKiem.textContent = viec.done ? "✓" : "";

        const tenViec = document.createElement("span");
        tenViec.className = "ten-viec";
        tenViec.textContent = viec.ten;

        chonDiv.appendChild(oKiem);
        chonDiv.appendChild(tenViec);

        const nutXoa = document.createElement("button");
        nutXoa.type = "button";
        nutXoa.className = "nut-xoa";
        nutXoa.textContent = "Xoá";
        nutXoa.addEventListener("click", function () {
            danhSachViec.splice(index, 1);
            ketXuat();
        });

        li.appendChild(chonDiv);
        li.appendChild(nutXoa);
        danhSachEl.appendChild(li);
    });

    const chuaXong = danhSachViec.filter(function (v) {
        return !v.done;
    }).length;
    thongKeEl.textContent = "Còn " + chuaXong + " việc chưa hoàn thành";
}

formViec.addEventListener("submit", function (event) {
    event.preventDefault();
    const noiDung = nhapViec.value.trim();
    if (!noiDung) return;

    danhSachViec.push({ ten: noiDung, done: false });
    nhapViec.value = "";
    nhapViec.focus();
    ketXuat();
});

ketXuat();
