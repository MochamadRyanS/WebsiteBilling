// ============================================
// DATA SIMULASI (Pengganti Database)
// ============================================

/**
 * Data customer disimpan dalam array JavaScript.
 * Setiap objek mewakili satu pelanggan dengan info lengkap.
 * Data ini bisa dimodifikasi oleh admin melalui dashboard.
 */
let customers = [
    {
        id: 1,
        username: "user",
        password: "user",
        name: "Budi Santoso",
        phone: "081234567890",
        address: "Jl. Merpati No. 12, RT 03/RW 05, Kelurahan Sukamaju",
        package: "Standard 25 Mbps - Rp 175.000",
        status: "lunas",
        joinDate: "15 Januari 2024",
        history: [
            { month: "Januari 2026", package: "Standard 25 Mbps", amount: "Rp 175.000", status: "lunas", paidDate: "05 Jan 2026" },
            { month: "Desember 2025", package: "Standard 25 Mbps", amount: "Rp 175.000", status: "lunas", paidDate: "03 Des 2025" },
            { month: "November 2025", package: "Standard 25 Mbps", amount: "Rp 175.000", status: "lunas", paidDate: "02 Nov 2025" },
            { month: "Oktober 2025", package: "Basic 10 Mbps", amount: "Rp 100.000", status: "lunas", paidDate: "01 Okt 2025" },
            { month: "September 2025", package: "Basic 10 Mbps", amount: "Rp 100.000", status: "lunas", paidDate: "04 Sep 2025" },
        ]
    },
    {
        id: 2,
        username: "siti",
        password: "siti123",
        name: "Siti Rahayu",
        phone: "082198765432",
        address: "Jl. Kenanga No. 8, RT 01/RW 03, Kelurahan Harapan Jaya",
        package: "Premium 50 Mbps - Rp 250.000",
        status: "belum",
        joinDate: "20 Maret 2024",
        history: [
            { month: "Januari 2026", package: "Premium 50 Mbps", amount: "Rp 250.000", status: "belum", paidDate: "-" },
            { month: "Desember 2025", package: "Premium 50 Mbps", amount: "Rp 250.000", status: "lunas", paidDate: "10 Des 2025" },
            { month: "November 2025", package: "Premium 50 Mbps", amount: "Rp 250.000", status: "lunas", paidDate: "08 Nov 2025" },
        ]
    },
    {
        id: 3,
        username: "agus",
        password: "agus123",
        name: "Agus Wijaya",
        phone: "085312345678",
        address: "Jl. Dahlia No. 22, RT 05/RW 02, Kelurahan Cempaka Putih",
        package: "Basic 10 Mbps - Rp 100.000",
        status: "lunas",
        joinDate: "01 Juni 2024",
        history: [
            { month: "Januari 2026", package: "Basic 10 Mbps", amount: "Rp 100.000", status: "lunas", paidDate: "02 Jan 2026" },
            { month: "Desember 2025", package: "Basic 10 Mbps", amount: "Rp 100.000", status: "lunas", paidDate: "01 Des 2025" },
        ]
    },
    {
        id: 4,
        username: "dewi",
        password: "dewi123",
        name: "Dewi Lestari",
        phone: "087811223344",
        address: "Jl. Anggrek No. 5, RT 02/RW 04, Kelurahan Mekar Sari",
        package: "Ultra 100 Mbps - Rp 400.000",
        status: "belum",
        joinDate: "10 Agustus 2024",
        history: [
            { month: "Januari 2026", package: "Ultra 100 Mbps", amount: "Rp 400.000", status: "belum", paidDate: "-" },
            { month: "Desember 2025", package: "Ultra 100 Mbps", amount: "Rp 400.000", status: "lunas", paidDate: "15 Des 2025" },
        ]
    },
    {
        id: 5,
        username: "rudi",
        password: "rudi123",
        name: "Rudi Hermawan",
        phone: "081355667788",
        address: "Jl. Mawar No. 17, RT 04/RW 01, Kelurahan Taman Indah",
        package: "Standard 25 Mbps - Rp 175.000",
        status: "lunas",
        joinDate: "05 Oktober 2024",
        history: [
            { month: "Januari 2026", package: "Standard 25 Mbps", amount: "Rp 175.000", status: "lunas", paidDate: "07 Jan 2026" },
            { month: "Desember 2025", package: "Standard 25 Mbps", amount: "Rp 175.000", status: "lunas", paidDate: "05 Des 2025" },
        ]
    },
    {
        id: 6,
        username: "maya",
        password: "maya123",
        name: "Maya Putri",
        phone: "089922334455",
        address: "Jl. Melati No. 3, RT 06/RW 03, Kelurahan Bunga Raya",
        package: "Premium 50 Mbps - Rp 250.000",
        status: "belum",
        joinDate: "12 November 2024",
        history: [
            { month: "Januari 2026", package: "Premium 50 Mbps", amount: "Rp 250.000", status: "belum", paidDate: "-" },
        ]
    }
];

/**
 * Data akun admin (simulasi)
 */
const adminAccount = {
    username: "admin",
    password: "admin"
};

/**
 * Variabel untuk menyimpan state aplikasi
 */
let currentUser = null; // Customer yang sedang login
let editingUserId = null; // ID user yang sedang diedit oleh admin

// ============================================
// FUNGSI NAVIGASI HALAMAN (SPA-like)
// ============================================

/**
 * Menampilkan halaman tertentu dan menyembunyikan yang lain.
 * Semua halaman adalah <section> dengan class "page".
 * Hanya satu halaman yang memiliki class "active" pada satu waktu.
 * 
 * @param {string} pageId - ID dari section yang ingin ditampilkan
 */
function showPage(pageId) {
    // Sembunyikan semua halaman
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Tampilkan halaman yang dipilih
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Tutup sidebar jika terbuka (untuk mobile)
    closeSidebars();
}

// ============================================
// FUNGSI LOGIN
// ============================================

/**
 * Menangani proses login.
 * Memeriksa username dan password terhadap data admin dan customer.
 * Jika cocok, arahkan ke dashboard yang sesuai.
 */
function handleLogin() {
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value.trim();
    const errorEl = document.getElementById('login-error');

    // Sembunyikan pesan error sebelumnya
    errorEl.style.display = 'none';

    // Validasi input kosong
    if (!username || !password) {
        errorEl.textContent = 'Username dan password harus diisi!';
        errorEl.style.display = 'block';
        return;
    }

    // Cek apakah login sebagai Admin
    if (username === adminAccount.username && password === adminAccount.password) {
        showPage('page-admin');
        renderAdminDashboard();
        showToast('Selamat datang, Administrator!');
        clearLoginForm();
        return;
    }

    // Cek apakah login sebagai Customer
    const customer = customers.find(c => c.username === username && c.password === password);
    if (customer) {
        currentUser = customer;
        showPage('page-customer');
        renderCustomerDashboard();
        showToast('Selamat datang, ' + customer.name + '!');
        clearLoginForm();
        return;
    }

    // Jika tidak cocok, tampilkan error
    errorEl.textContent = 'Username atau password salah!';
    errorEl.style.display = 'block';
}

/**
 * Membersihkan form login setelah berhasil login
 */
function clearLoginForm() {
    document.getElementById('login-username').value = '';
    document.getElementById('login-password').value = '';
    document.getElementById('login-error').style.display = 'none';
}

/**
 * Menangani proses logout.
 * Mengembalikan pengguna ke halaman login.
 */
function handleLogout() {
    currentUser = null;
    showPage('page-login');
    showToast('Anda telah keluar dari sistem.');
}

// ============================================
// FUNGSI REGISTRASI
// ============================================

/**
 * Menangani proses registrasi pelanggan baru.
 * Memvalidasi input, memeriksa duplikasi username,
 * dan menambahkan customer baru ke array data.
 */
function handleRegister() {
    const name = document.getElementById('reg-name').value.trim();
    const address = document.getElementById('reg-address').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const pkg = document.getElementById('reg-package').value;
    const username = document.getElementById('reg-username').value.trim();
    const password = document.getElementById('reg-password').value.trim();
    const errorEl = document.getElementById('register-error');
    const successEl = document.getElementById('register-success');

    // Reset pesan
    errorEl.style.display = 'none';
    successEl.style.display = 'none';

    // Validasi semua field harus diisi
    if (!name || !address || !phone || !pkg || !username || !password) {
        errorEl.textContent = 'Semua field harus diisi!';
        errorEl.style.display = 'block';
        return;
    }

    // Validasi panjang password minimal 4 karakter
    if (password.length < 4) {
        errorEl.textContent = 'Password minimal 4 karakter!';
        errorEl.style.display = 'block';
        return;
    }

    // Cek duplikasi username
    const existingUser = customers.find(c => c.username === username);
    if (existingUser || username === adminAccount.username) {
        errorEl.textContent = 'Username sudah digunakan! Pilih username lain.';
        errorEl.style.display = 'block';
        return;
    }

    // Buat customer baru
    const newCustomer = {
        id: customers.length + 1,
        username: username,
        password: password,
        name: name,
        phone: phone,
        address: address,
        package: pkg,
        status: "belum",
        joinDate: getCurrentDate(),
        history: [
            {
                month: getCurrentMonth(),
                package: pkg.split(' - ')[0],
                amount: pkg.split(' - ')[1],
                status: "belum",
                paidDate: "-"
            }
        ]
    };

    // Tambahkan ke array customers
    customers.push(newCustomer);

    // Tampilkan pesan sukses
    successEl.textContent = 'Registrasi berhasil! Silakan login dengan akun baru Anda.';
    successEl.style.display = 'block';

    // Reset form setelah 2 detik dan arahkan ke halaman login
    setTimeout(() => {
        document.getElementById('reg-name').value = '';
        document.getElementById('reg-address').value = '';
        document.getElementById('reg-phone').value = '';
        document.getElementById('reg-package').value = '';
        document.getElementById('reg-username').value = '';
        document.getElementById('reg-password').value = '';
        successEl.style.display = 'none';
        showPage('page-login');
        showToast('Akun berhasil dibuat! Silakan login.');
    }, 2000);
}

// ============================================
// RENDER DASHBOARD CUSTOMER
// ============================================

/**
 * Merender semua data pada dashboard customer.
 * Mengisi profil, tagihan, dan riwayat pembayaran.
 */
function renderCustomerDashboard() {
    if (!currentUser) return;

    // Update nama di topbar
    document.getElementById('customer-topbar-name').textContent = currentUser.name;

    // === Tab Profil ===
    document.getElementById('profile-name').textContent = currentUser.name;
    document.getElementById('profile-package').textContent = currentUser.package;
    document.getElementById('profile-address').textContent = currentUser.address;
    document.getElementById('profile-joined').textContent = currentUser.joinDate;

    // Status badge
    const statusEl = document.getElementById('profile-status');
    if (currentUser.status === 'lunas') {
        statusEl.textContent = '✅ LUNAS';
        statusEl.className = 'badge-large badge-lunas';
    } else {
        statusEl.textContent = '⚠️ BELUM BAYAR';
        statusEl.className = 'badge-large badge-belum';
    }

    // Jumlah tagihan
    const amount = currentUser.package.split(' - ')[1] || 'Rp 0';
    document.getElementById('profile-amount').textContent = amount;

    // === Tab Tagihan ===
    const now = new Date();
    const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    document.getElementById('invoice-period').textContent =
        'Periode: ' + monthNames[now.getMonth()] + ' ' + now.getFullYear();

    const invoiceStatus = document.getElementById('invoice-status');
    if (currentUser.status === 'lunas') {
        invoiceStatus.textContent = 'LUNAS';
        invoiceStatus.className = 'badge-large badge-lunas';
    } else {
        invoiceStatus.textContent = 'BELUM BAYAR';
        invoiceStatus.className = 'badge-large badge-belum';
    }

    // Tabel invoice
    const packageName = currentUser.package.split(' - ')[0];
    const invoiceBody = document.getElementById('invoice-table-body');
    invoiceBody.innerHTML = `
        <tr>
            <td>Biaya Langganan Internet - ${packageName}</td>
            <td>${amount}</td>
        </tr>
        <tr>
            <td>Biaya Administrasi</td>
            <td>Rp 0</td>
        </tr>
    `;
    document.getElementById('invoice-total').textContent = amount;

    // === Tab Riwayat ===
    const historyBody = document.getElementById('history-table-body');
    historyBody.innerHTML = '';
    currentUser.history.forEach((item, index) => {
        const statusBadge = item.status === 'lunas'
            ? '<span class="badge badge-lunas">LUNAS</span>'
            : '<span class="badge badge-belum">BELUM BAYAR</span>';
        historyBody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.month}</td>
                <td>${item.package}</td>
                <td>${item.amount}</td>
                <td>${statusBadge}</td>
                <td>${item.paidDate}</td>
            </tr>
        `;
    });

    // Reset ke tab profil
    showCustomerTab('tab-profil', document.querySelector('#sidebar-customer .nav-item'));
}

// ============================================
// RENDER DASHBOARD ADMIN
// ============================================

/**
 * Merender semua data pada dashboard admin.
 * Menghitung statistik dan mengisi tabel manajemen user.
 */
function renderAdminDashboard() {
    // === Hitung Statistik ===
    const totalCustomers = customers.length;
    const lunasCount = customers.filter(c => c.status === 'lunas').length;
    const belumCount = customers.filter(c => c.status === 'belum').length;

    // Hitung total pendapatan dari customer yang sudah bayar
    let totalRevenue = 0;
    customers.forEach(c => {
        if (c.status === 'lunas') {
            const amountStr = c.package.split(' - ')[1] || 'Rp 0';
            const numericAmount = parseInt(amountStr.replace(/[^0-9]/g, ''));
            totalRevenue += numericAmount;
        }
    });

    // Update statistik di monitoring panel
    document.getElementById('stat-total-customers').textContent = totalCustomers;
    document.getElementById('stat-lunas').textContent = lunasCount;
    document.getElementById('stat-belum-bayar').textContent = belumCount;
    document.getElementById('stat-total-revenue').textContent = formatRupiah(totalRevenue);

    // === Render Chart Sederhana ===
    renderChart(lunasCount, belumCount, totalCustomers);

    // === Render Tabel User ===
    renderAdminUsersTable(customers);
}

/**
 * Merender chart bar sederhana menggunakan CSS.
 * Menampilkan perbandingan jumlah lunas vs belum bayar.
 */
function renderChart(lunas, belum, total) {
    const container = document.getElementById('chart-container');
    const maxHeight = 150; // Tinggi maksimal bar dalam pixel
    const lunasHeight = total > 0 ? (lunas / total) * maxHeight : 0;
    const belumHeight = total > 0 ? (belum / total) * maxHeight : 0;

    container.innerHTML = `
        <div class="chart-bar-item">
            <span class="chart-bar-value">${lunas}</span>
            <div class="chart-bar" style="height: ${lunasHeight}px; background: var(--success);"></div>
            <span class="chart-bar-label">Lunas</span>
        </div>
        <div class="chart-bar-item">
            <span class="chart-bar-value">${belum}</span>
            <div class="chart-bar" style="height: ${belumHeight}px; background: var(--danger);"></div>
            <span class="chart-bar-label">Belum Bayar</span>
        </div>
        <div class="chart-bar-item">
            <span class="chart-bar-value">${total}</span>
            <div class="chart-bar" style="height: ${maxHeight}px; background: var(--accent);"></div>
            <span class="chart-bar-label">Total</span>
        </div>
    `;
}

/**
 * Merender tabel manajemen user di dashboard admin.
 * Menampilkan semua customer dengan tombol aksi.
 * 
 * @param {Array} data - Array customer yang akan ditampilkan
 */
function renderAdminUsersTable(data) {
    const tbody = document.getElementById('admin-users-table');
    tbody.innerHTML = '';

    if (data.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 40px; color: var(--text-secondary);">
                    Tidak ada data customer ditemukan.
                </td>
            </tr>
        `;
        return;
    }

    data.forEach((customer, index) => {
        const statusBadge = customer.status === 'lunas'
            ? '<span class="badge badge-lunas">LUNAS</span>'
            : '<span class="badge badge-belum">BELUM BAYAR</span>';

        const toggleBtnClass = customer.status === 'lunas' ? 'btn-danger' : 'btn-success';
        const toggleBtnText = customer.status === 'lunas' ? 'Set Belum Bayar' : 'Set Lunas';

        // Tombol WhatsApp hanya muncul jika status belum bayar
        const whatsappBtn = customer.status === 'belum'
            ? `<button class="btn btn-sm btn-whatsapp" onclick="sendWhatsApp(${customer.id})">💬 WhatsApp</button>`
            : '';

        tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>
                    <strong>${customer.name}</strong>
                    <div class="customer-phone">📱 ${customer.phone || '-'}</div>
                </td>
                <td>${customer.address}</td>
                <td>${customer.package.split(' - ')[0]}</td>
                <td>${statusBadge}</td>
                <td>
                    <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                        <button class="btn btn-sm btn-primary" onclick="openEditModal(${customer.id})">✏️ Edit</button>
                        <button class="btn btn-sm ${toggleBtnClass}" onclick="toggleStatus(${customer.id})">${toggleBtnText}</button>
                        ${whatsappBtn}
                    </div>
                </td>
            </tr>
        `;
    });
}

// ============================================
// FUNGSI ADMIN: TOGGLE STATUS PEMBAYARAN
// ============================================

/**
 * Mengubah status pembayaran customer secara cepat.
 * Jika lunas -> belum bayar, dan sebaliknya.
 * 
 * @param {number} customerId - ID customer yang statusnya akan diubah
 */
function toggleStatus(customerId) {
    const customer = customers.find(c => c.id === customerId);
    if (!customer) return;

    // Toggle status
    customer.status = customer.status === 'lunas' ? 'belum' : 'lunas';

    // Update riwayat terbaru juga
    if (customer.history.length > 0) {
        customer.history[0].status = customer.status;
        if (customer.status === 'lunas') {
            customer.history[0].paidDate = getCurrentShortDate();
        } else {
            customer.history[0].paidDate = '-';
        }
    }

    // Render ulang dashboard admin
    renderAdminDashboard();

    // Tampilkan notifikasi
    const statusText = customer.status === 'lunas' ? 'LUNAS' : 'BELUM BAYAR';
    showToast(`Status ${customer.name} diubah menjadi ${statusText}`);
}

// ============================================
// FUNGSI ADMIN: KIRIM PESAN WHATSAPP
// ============================================

/**
 * Membuka WhatsApp untuk mengirim pesan tagihan ke customer.
 * Menggunakan WhatsApp Web/App API (wa.me).
 * Pesan berisi template tagihan yang sudah diformat.
 * 
 * @param {number} customerId - ID customer yang akan dihubungi
 */
function sendWhatsApp(customerId) {
    const customer = customers.find(c => c.id === customerId);
    if (!customer) return;

    // Ambil nomor telepon dan format ke format internasional (62xxx)
    let phoneNumber = customer.phone || '';
    if (!phoneNumber) {
        showToast('Nomor WhatsApp customer belum tersedia!');
        return;
    }

    // Konversi format nomor: 08xxx -> 628xxx
    phoneNumber = phoneNumber.replace(/^0/, '62').replace(/[^0-9]/g, '');

    // Ambil informasi tagihan
    const packageName = customer.package.split(' - ')[0] || '-';
    const amount = customer.package.split(' - ')[1] || 'Rp 0';
    const currentMonth = getCurrentMonth();

    // Template pesan WhatsApp untuk tagihan
    const message = `Assalamualaikum Wr. Wb.

Yth. Bapak/Ibu *${customer.name}*,

Kami dari *NetBill RT/RW Net* ingin menginformasikan bahwa tagihan internet Anda untuk periode *${currentMonth}* belum terbayar.

📋 *Detail Tagihan:*
━━━━━━━━━━━━━━━━
👤 Nama: ${customer.name}
📍 Alamat: ${customer.address}
📶 Paket: ${packageName}
💰 Total Tagihan: *${amount}*
📅 Periode: ${currentMonth}
🔴 Status: *BELUM BAYAR*
━━━━━━━━━━━━━━━━

Mohon segera melakukan pembayaran agar layanan internet Anda tetap aktif.

Terima kasih atas perhatian dan kerjasamanya. 🙏

Wassalamualaikum Wr. Wb.
_Admin NetBill RT/RW Net_`;

    // Encode pesan untuk URL
    const encodedMessage = encodeURIComponent(message);

    // Buka WhatsApp dengan nomor dan pesan
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');

    showToast(`Membuka WhatsApp untuk ${customer.name}...`);
}

/**
 * Mengirim pesan WhatsApp ke semua customer yang belum bayar.
 * Membuka tab WhatsApp satu per satu dengan jeda.
 */
function sendWhatsAppToAll() {
    const unpaidCustomers = customers.filter(c => c.status === 'belum');

    if (unpaidCustomers.length === 0) {
        showToast('Semua customer sudah lunas! 🎉');
        return;
    }

    // Konfirmasi sebelum mengirim ke semua
    const confirmed = confirm(
        `Anda akan mengirim pesan tagihan via WhatsApp ke ${unpaidCustomers.length} customer yang belum bayar:\n\n` +
        unpaidCustomers.map(c => `• ${c.name} (${c.phone || 'No HP belum ada'})`).join('\n') +
        '\n\nLanjutkan?'
    );

    if (!confirmed) return;

    // Buka WhatsApp untuk setiap customer dengan jeda 1 detik
    unpaidCustomers.forEach((customer, index) => {
        setTimeout(() => {
            sendWhatsApp(customer.id);
        }, index * 1500); // Jeda 1.5 detik antar pesan
    });

    showToast(`Mengirim pesan ke ${unpaidCustomers.length} customer...`);
}

// ============================================
// FUNGSI ADMIN: EDIT DATA CUSTOMER (Modal)
// ============================================

/**
 * Membuka modal edit dan mengisi form dengan data customer.
 * 
 * @param {number} customerId - ID customer yang akan diedit
 */
function openEditModal(customerId) {
    const customer = customers.find(c => c.id === customerId);
    if (!customer) return;

    editingUserId = customerId;

    // Isi form dengan data customer saat ini
    document.getElementById('edit-name').value = customer.name;
    document.getElementById('edit-address').value = customer.address;
    document.getElementById('edit-phone').value = customer.phone || '';
    document.getElementById('edit-package').value = customer.package;
    document.getElementById('edit-status').value = customer.status;

    // Tampilkan modal
    document.getElementById('modal-edit').style.display = 'flex';
}

/**
 * Menutup modal edit.
 */
function closeModal() {
    document.getElementById('modal-edit').style.display = 'none';
    editingUserId = null;
}

/**
 * Menyimpan perubahan data customer dari modal edit.
 * Mengupdate data di array customers dan merender ulang tabel.
 */
function saveEdit() {
    if (editingUserId === null) return;

    const customer = customers.find(c => c.id === editingUserId);
    if (!customer) return;

    // Update data customer
    customer.name = document.getElementById('edit-name').value.trim();
    customer.address = document.getElementById('edit-address').value.trim();
    customer.phone = document.getElementById('edit-phone').value.trim();
    customer.package = document.getElementById('edit-package').value;
    customer.status = document.getElementById('edit-status').value;

    // Update riwayat terbaru
    if (customer.history.length > 0) {
        customer.history[0].package = customer.package.split(' - ')[0];
        customer.history[0].amount = customer.package.split(' - ')[1] || 'Rp 0';
        customer.history[0].status = customer.status;
        if (customer.status === 'lunas') {
            customer.history[0].paidDate = getCurrentShortDate();
        } else {
            customer.history[0].paidDate = '-';
        }
    }

    // Tutup modal dan render ulang
    closeModal();
    renderAdminDashboard();
    showToast('Data ' + customer.name + ' berhasil diperbarui!');
}

// ============================================
// FUNGSI ADMIN: FILTER & PENCARIAN
// ============================================

/**
 * Memfilter tabel user berdasarkan pencarian nama dan status.
 * Dipanggil setiap kali input pencarian atau dropdown filter berubah.
 */
function filterUsers() {
    const searchTerm = document.getElementById('search-user').value.toLowerCase();
    const statusFilter = document.getElementById('filter-status').value;

    let filtered = customers;

    // Filter berdasarkan nama
    if (searchTerm) {
        filtered = filtered.filter(c =>
            c.name.toLowerCase().includes(searchTerm)
        );
    }

    // Filter berdasarkan status
    if (statusFilter !== 'all') {
        filtered = filtered.filter(c => c.status === statusFilter);
    }

    // Render tabel dengan data yang sudah difilter
    renderAdminUsersTable(filtered);
}

// ============================================
// FUNGSI TAB NAVIGASI (Customer & Admin)
// ============================================

/**
 * Menampilkan tab tertentu di dashboard customer.
 * 
 * @param {string} tabId - ID dari tab yang ingin ditampilkan
 * @param {HTMLElement} clickedNav - Elemen navigasi yang diklik
 */
function showCustomerTab(tabId, clickedNav) {
    // Sembunyikan semua tab di halaman customer
    const customerPage = document.getElementById('page-customer');
    customerPage.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Tampilkan tab yang dipilih
    const targetTab = document.getElementById(tabId);
    if (targetTab) {
        targetTab.classList.add('active');
    }

    // Update active state pada navigasi
    const sidebar = document.getElementById('sidebar-customer');
    sidebar.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
        item.classList.remove('active');
    });
    if (clickedNav) {
        clickedNav.classList.add('active');
    }

    // Tutup sidebar di mobile
    closeSidebars();
}

/**
 * Menampilkan tab tertentu di dashboard admin.
 * 
 * @param {string} tabId - ID dari tab yang ingin ditampilkan
 * @param {HTMLElement} clickedNav - Elemen navigasi yang diklik
 */
function showAdminTab(tabId, clickedNav) {
    // Sembunyikan semua tab di halaman admin
    const adminPage = document.getElementById('page-admin');
    adminPage.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Tampilkan tab yang dipilih
    const targetTab = document.getElementById(tabId);
    if (targetTab) {
        targetTab.classList.add('active');
    }

    // Update active state pada navigasi
    const sidebar = document.getElementById('sidebar-admin');
    sidebar.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
        item.classList.remove('active');
    });
    if (clickedNav) {
        clickedNav.classList.add('active');
    }

    // Tutup sidebar di mobile
    closeSidebars();
}

// ============================================
// FUNGSI SIDEBAR (Mobile Toggle)
// ============================================

/**
 * Toggle tampilan sidebar (buka/tutup) untuk tampilan mobile.
 * 
 * @param {string} sidebarId - ID dari sidebar yang akan di-toggle
 */
function toggleSidebar(sidebarId) {
    const sidebar = document.getElementById(sidebarId);
    sidebar.classList.toggle('open');

    // Toggle overlay
    let overlay = document.querySelector('.sidebar-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        overlay.onclick = closeSidebars;
        document.body.appendChild(overlay);
    }
    overlay.classList.toggle('active');
}

/**
 * Menutup semua sidebar dan overlay.
 */
function closeSidebars() {
    document.querySelectorAll('.sidebar').forEach(s => s.classList.remove('open'));
    const overlay = document.querySelector('.sidebar-overlay');
    if (overlay) {
        overlay.classList.remove('active');
    }
}

// ============================================
// FUNGSI UTILITAS
// ============================================

/**
 * Menampilkan toast notification.
 * Toast akan muncul selama 3 detik lalu menghilang.
 * 
 * @param {string} message - Pesan yang akan ditampilkan
 */
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    toastMsg.textContent = message;
    toast.style.display = 'block';

    // Sembunyikan setelah 3 detik
    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}

/**
 * Mendapatkan tanggal saat ini dalam format Indonesia.
 * Contoh output: "17 Februari 2026"
 */
function getCurrentDate() {
    const now = new Date();
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    return `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
}

/**
 * Mendapatkan tanggal singkat saat ini.
 * Contoh output: "17 Feb 2026"
 */
function getCurrentShortDate() {
    const now = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
        'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    return `${String(now.getDate()).padStart(2, '0')} ${months[now.getMonth()]} ${now.getFullYear()}`;
}

/**
 * Mendapatkan bulan dan tahun saat ini.
 * Contoh output: "Februari 2026"
 */
function getCurrentMonth() {
    const now = new Date();
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    return `${months[now.getMonth()]} ${now.getFullYear()}`;
}

/**
 * Format angka menjadi format Rupiah.
 * Contoh: 175000 -> "Rp 175.000"
 * 
 * @param {number} amount - Jumlah yang akan diformat
 * @returns {string} String dalam format Rupiah
 */
function formatRupiah(amount) {
    return 'Rp ' + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// ============================================
// INISIALISASI SAAT HALAMAN DIMUAT
// ============================================

/**
 * Event listener saat DOM selesai dimuat.
 * Menampilkan halaman login sebagai halaman awal.
 */
document.addEventListener('DOMContentLoaded', function () {
    // Pastikan halaman login ditampilkan pertama kali
    showPage('page-login');

    // Tambahkan event listener untuk Enter key pada form login
    document.getElementById('login-password').addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            handleLogin();
        }
    });

    document.getElementById('login-username').addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            handleLogin();
        }
    });

    // Tutup modal saat klik di luar konten modal
    document.getElementById('modal-edit').addEventListener('click', function (e) {
        if (e.target === this) {
            closeModal();
        }
    });
});