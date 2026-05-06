// --- 1. Validasi Login ---
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value.trim();
        const pass = document.getElementById('password').value.trim();
        const user = dataPengguna.find(u => u.email === email && u.password === pass);

        if (user) {
            sessionStorage.setItem('namaUser', user.nama);
            window.location.href = 'dashboard.html';
        } else {
            alert('Email atau password yang anda masukkan salah.');
        }
    });
}

// --- 2. Greeting di Dashboard ---
const greetLabel = document.getElementById('greeting');
if (greetLabel) {
    const jam = new Date().getHours();
    const nama = sessionStorage.getItem('namaUser') || 'Mahasiswa';
    const salam = jam < 12 ? 'Selamat Pagi' : jam < 15 ? 'Selamat Siang' : 'Selamat Sore';
    greetLabel.innerText = `${salam}, ${nama}`;
}

// --- 3. Tracking Pengiriman ---
function cariDO() {
    const noDO = document.getElementById('inputDO').value.trim();
    const hasil = document.getElementById('trackingResult');

    if (!noDO) {
        hasil.innerHTML = '<p style="color: var(--ut-muted);">Silakan masukkan nomor DO terlebih dahulu.</p>';
        return;
    }

    const data = dataTracking[noDO];
    if (!data) {
        hasil.innerHTML = '<p style="color: var(--ut-muted);">Nomor DO tidak ditemukan. Coba lagi dengan nomor yang benar.</p>';
        return;
    }

    hasil.innerHTML = `
        <div class="tracking-card">
            <h3>${data.nama}</h3>
            <p>Status: <strong>${data.status}</strong></p>
            <p>Ekspedisi: ${data.ekspedisi} • Tanggal Kirim: ${data.tanggalKirim}</p>
            <hr>
            <ul class="tracking-list">
                ${data.perjalanan.map(p => `
                    <li class="status-${p.state || 'done'}">
                        <strong>${p.waktu}</strong> - ${p.keterangan}
                    </li>
                `).join('')}
            </ul>
        </div>`;
}

// --- 4. Load & Tambah Stok ---
function loadDataStok() {
    const table = document.getElementById('stokBody');
    if (!table) return;
    table.innerHTML = '';

    dataBahanAjar.forEach(item => {
        const row = `
            <tr>
                <td><img src="${item.cover}" class="img-cover" alt="Cover ${item.namaBarang}"></td>
                <td>${item.kodeBarang}</td>
                <td>${item.namaBarang}</td>
                <td>${item.stok}</td>
            </tr>`;
        table.innerHTML += row;
    });
}

function tambahStokManual() {
    const table = document.getElementById('stokBody');
    if (!table) return;

    const newRow = `
        <tr>
            <td><img src="assets/mikrobiologi.jpg" class="img-cover" alt="Cover Buku Baru"></td>
            <td>NEW001</td>
            <td>Buku Tambahan Baru</td>
            <td>100</td>
        </tr>`;
    table.innerHTML += newRow;
}

// --- 5. Modal Function ---
function openModal(msg) {
    const modal = document.getElementById('simpleModal');
    const modalText = document.getElementById('modalText');
    if (!modal || !modalText) return;

    modalText.innerText = msg;
    modal.classList.add('show');
}

function closeModal() {
    const modal = document.getElementById('simpleModal');
    if (!modal) return;

    modal.classList.remove('show');
}

document.addEventListener('click', function (event) {
    const modal = document.getElementById('simpleModal');
    if (!modal) return;
    if (event.target === modal) {
        closeModal();
    }
});