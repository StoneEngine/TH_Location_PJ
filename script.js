const apiKey = "a9dae22b65f2e4c035adc79266835204";
const searchBtn = document.getElementById('search-btn');
const shopInput = document.getElementById('shop-input');
const provinceInput = document.getElementById('province-input');
const listEl = document.getElementById('shop-list');

function doSearch() {
    const name = shopInput.value.trim();
    const province = provinceInput.value.trim();

    // รวมคำค้นหา
    let fullKeyword = `${name} ${province}`.trim();

    if (!fullKeyword) {
        alert('พิมพ์อะไรลงไปบ้างดิวะ!');
        return;
    }

    listEl.innerHTML = '<li style="grid-column: span 3; text-align: center;">⏳ กำลังค้นหา...</li>';

    // ดึง 12 สถานที่ (3 คอลัมน์ x 4 แถว)
    const apiUrl = `https://api.longdo.com/POIService/json/search?keyword=${encodeURIComponent(fullKeyword)}&key=${apiKey}&limit=12`;

    fetch(apiUrl)
        .then(res => res.json())
        .then(data => {
            listEl.innerHTML = '';
            if (data && data.data && data.data.length > 0) {
                data.data.forEach(place => {
                    listEl.innerHTML += `
                        <li class="shop-card">
                            <div>
                                <b>${place.name}</b>
                                <small style="color:#999;">🆔 ID: ${place.id}</small><br><br>
                                📍 <b>ที่อยู่:</b> ${place.address || 'ไม่มีข้อมูล'}<br>
                                📞 <b>เบอร์โทร:</b> ${place.tel || 'ไม่ระบุ'}<br>
                                🏢 <b>ประเภท:</b> ${place.type || 'ทั่วไป'}
                            </div>
                            <a href="https://map.longdo.com/p/${place.id}" target="_blank">🔗 ดูแผนที่จริง</a>
                        </li>`;
                });
            } else {
                listEl.innerHTML = '<li style="grid-column: span 3; text-align: center;">❌ ไม่พบสถานที่</li>';
            }
        })
        .catch(err => {
            console.error(err);
            listEl.innerHTML = '<li style="grid-column: span 3; text-align: center;">❌ ระบบพัง เช็กเน็ตมึงดู</li>';
        });
}

searchBtn.addEventListener('click', doSearch);

// กด Enter เพื่อค้นหา
[shopInput, provinceInput].forEach(el => {
    el.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') doSearch();
    });
});

// ทำให้จิ้มแล้วโชว์ List ทั้งหมดทันที ไม่ต้องรอลบคำเก่า
provinceInput.addEventListener('focus', function() {
    this.select(); // คลุมดำข้อความเดิมไว้ จิ้มปุ๊บ List เด้งปั๊บ
});

// ถ้ามึงอยากให้จิ้มปุ๊บ List เด้งปั๊บแบบไม่ต้องรอพิมพ์ (สำหรับบาง Browser)
provinceInput.addEventListener('mousedown', function () {
    this.value = '';
});