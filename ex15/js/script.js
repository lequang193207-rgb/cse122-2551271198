const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const banPhimEl = document.getElementById("ban-phim");

let bieuThuc = "";

function capNhatManHinh(ketQuaHienThi) {
    phepTinhEl.textContent = bieuThuc || "0";
    if (ketQuaHienThi !== undefined) {
        ketQuaEl.textContent = ketQuaHienThi;
    }
}

function tinhBieuThuc(chuoi) {
    const chuanHoa = chuoi
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");

    if (!/^[0-9+\-*/.%()\s]+$/.test(chuanHoa)) {
        throw new Error("Biểu thức không hợp lệ");
    }

    const ketQua = Function('"use strict"; return (' + chuanHoa + ')')();
    if (!Number.isFinite(ketQua)) {
        throw new Error("Lỗi chia cho 0");
    }
    return Number(ketQua.toFixed(10));
}

banPhimEl.addEventListener("click", function (event) {
    const btn = event.target.closest("button");
    if (!btn) return;

    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === "clear") {
        bieuThuc = "";
        capNhatManHinh("0");
        return;
    }

    if (action === "equals") {
        if (!bieuThuc) return;
        try {
            const kq = tinhBieuThuc(bieuThuc);
            capNhatManHinh(String(kq));
            bieuThuc = String(kq);
        } catch (err) {
            ketQuaEl.textContent = "Lỗi";
        }
        return;
    }

    if (value) {
        bieuThuc += value;
        capNhatManHinh();
    }
});
