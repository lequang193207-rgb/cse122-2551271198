let nhapNhay = false;

function anhChuSo(so) {
    return "images/0" + so + ".gif";
}

function capNhat() {
    const now = new Date();
    const gio = now.getHours();
    const phut = now.getMinutes();
    const giay = now.getSeconds();

    document.getElementById("gio-chuc").src = anhChuSo(Math.floor(gio / 10));
    document.getElementById("gio-don-vi").src = anhChuSo(gio % 10);

    document.getElementById("phut-chuc").src = anhChuSo(Math.floor(phut / 10));
    document.getElementById("phut-don-vi").src = anhChuSo(phut % 10);

    document.getElementById("giay-chuc").src = anhChuSo(Math.floor(giay / 10));
    document.getElementById("giay-don-vi").src = anhChuSo(giay % 10);

    nhapNhay = !nhapNhay;
    const haiChamEls = document.querySelectorAll(".hai-cham");
    haiChamEls.forEach(function (el) {
        el.classList.toggle("an", nhapNhay);
    });

    const loiChaoEl = document.getElementById("loi-chao");
    if (gio < 12) {
        loiChaoEl.textContent = "Chào buổi sáng";
    } else if (gio < 18) {
        loiChaoEl.textContent = "Chào buổi chiều";
    } else {
        loiChaoEl.textContent = "Chào buổi tối";
    }
}

capNhat();
setInterval(capNhat, 1000);
