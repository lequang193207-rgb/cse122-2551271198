const kyQuanVietNam = [
    {
        tieuDe: "1. Vịnh Hạ Long",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        anh: "images/1-vinh-ha-long.jpg"
    },
    {
        tieuDe: "2. Hang Sơn Đoòng",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        anh: "images/2-son-doong.jpg"
    },
    {
        tieuDe: "3. Thác Bản Giốc",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        anh: "images/3-thac-ban-gioc.jpg"
    },
    {
        tieuDe: "4. Fansipan",
        moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
        anh: "images/4-fansipan.jpg"
    },
    {
        tieuDe: "5. Đồng bằng sông Cửu Long",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        anh: "images/5-mekong.jpg"
    },
    {
        tieuDe: "6. Động Phong Nha",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        anh: "images/6-phong-nha.jpg"
    }
];

const container = document.getElementById("danh-sach-ky-quan");

kyQuanVietNam.forEach(function (item) {
    const article = document.createElement("article");
    article.className = "the";
    article.innerHTML =
        '<img src="' + item.anh + '" alt="' + item.tieuDe + '">' +
        '<div class="the-noi-dung">' +
        '<h2>' + item.tieuDe + '</h2>' +
        '<p>' + item.moTa + '</p>' +
        '</div>';
    container.appendChild(article);
});
