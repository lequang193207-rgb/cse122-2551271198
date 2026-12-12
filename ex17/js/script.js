const formDangKy = document.getElementById("form-dang-ky");
const hoTenEl = document.getElementById("ho-ten");
const emailEl = document.getElementById("email");
const matKhauEl = document.getElementById("mat-khau");
const xacNhanEl = document.getElementById("xac-nhan");

function datTrangThai(inputEl, tbEl, hopLe, thongBao) {
    inputEl.classList.remove("loi", "ok");
    tbEl.classList.remove("loi", "ok");

    if (hopLe) {
        inputEl.classList.add("ok");
        tbEl.classList.add("ok");
        tbEl.textContent = "✓ Hợp lệ";
    } else {
        inputEl.classList.add("loi");
        tbEl.classList.add("loi");
        tbEl.textContent = "✗ " + thongBao;
    }
    return hopLe;
}

function kiemTraHoTen() {
    const val = hoTenEl.value.trim();
    const tb = document.getElementById("tb-ho-ten");
    if (val.length < 2) {
        return datTrangThai(hoTenEl, tb, false, "Họ và tên phải có ít nhất 2 ký tự");
    }
    return datTrangThai(hoTenEl, tb, true);
}

function kiemTraEmail() {
    const val = emailEl.value.trim();
    const tb = document.getElementById("tb-email");
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val) {
        return datTrangThai(emailEl, tb, false, "Email không được để trống");
    }
    if (!regexEmail.test(val)) {
        return datTrangThai(emailEl, tb, false, "Email không hợp lệ (thiếu @ hoặc tên miền)");
    }
    return datTrangThai(emailEl, tb, true);
}

function kiemTraMatKhau() {
    const val = matKhauEl.value;
    const tb = document.getElementById("tb-mat-khau");
    if (val.length < 6) {
        return datTrangThai(matKhauEl, tb, false, "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return datTrangThai(matKhauEl, tb, true);
}

function kiemTraXacNhan() {
    const val = xacNhanEl.value;
    const tb = document.getElementById("tb-xac-nhan");
    if (!val) {
        return datTrangThai(xacNhanEl, tb, false, "Vui lòng xác nhận lại mật khẩu");
    }
    if (val !== matKhauEl.value) {
        return datTrangThai(xacNhanEl, tb, false, "Mật khẩu xác nhận không khớp");
    }
    return datTrangThai(xacNhanEl, tb, true);
}

hoTenEl.addEventListener("input", kiemTraHoTen);
emailEl.addEventListener("input", kiemTraEmail);
matKhauEl.addEventListener("input", function () {
    kiemTraMatKhau();
    if (xacNhanEl.value) {
        kiemTraXacNhan();
    }
});
xacNhanEl.addEventListener("input", kiemTraXacNhan);

formDangKy.addEventListener("submit", function (event) {
    event.preventDefault();
    const okTen = kiemTraHoTen();
    const okEmail = kiemTraEmail();
    const okMk = kiemTraMatKhau();
    const okXn = kiemTraXacNhan();

    if (okTen && okEmail && okMk && okXn) {
        alert("Đăng ký tài khoản thành công!");
    }
});
