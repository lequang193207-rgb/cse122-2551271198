function capNhatLoiChao() {
    const gio = new Date().getHours();
    const loiChaoEl = document.getElementById("loi-chao");
    if (gio < 12) {
        loiChaoEl.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChaoEl.textContent = "Chào buổi chiều!";
    } else {
        loiChaoEl.textContent = "Chào buổi tối!";
    }
}

function inLich(ngay, thang, nam) {
    const d = new Date(nam, thang - 1, ngay);
    const thu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(d);

    document.getElementById("hien-nam").textContent = d.getFullYear();
    document.getElementById("hien-thang").textContent = "Tháng " + (d.getMonth() + 1);
    document.getElementById("hien-ngay").textContent = d.getDate();
    document.getElementById("hien-thu").textContent = thu;
}

document.getElementById("form-lich").addEventListener("submit", function (event) {
    event.preventDefault();
    const ngay = parseInt(document.getElementById("ngay").value, 10);
    const thang = parseInt(document.getElementById("thang").value, 10);
    const nam = parseInt(document.getElementById("nam").value, 10);
    inLich(ngay, thang, nam);
});

const homNay = new Date();
document.getElementById("ngay").value = homNay.getDate();
document.getElementById("thang").value = homNay.getMonth() + 1;
document.getElementById("nam").value = homNay.getFullYear();

capNhatLoiChao();
inLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
