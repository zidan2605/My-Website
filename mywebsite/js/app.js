// Data Games
const games = [
    { id: 1, name: 'Mobile Legends', icon: '⚔️', desc: 'Diamond ML Termurah' },
    { id: 2, name: 'Free Fire', icon: '🔥', desc: 'Diamond FF Murah' },
    { id: 3, name: 'PUBG Mobile', icon: '🎯', desc: 'UC PUBG Promo' },
    { id: 4, name: 'Genshin Impact', icon: '⭐', desc: 'Genesis Crystal' },
    { id: 5, name: 'Valorant', icon: '💎', desc: 'VP Valorant' },
    { id: 6, name: 'Call of Duty', icon: '🎖️', desc: 'CP COD Mobile' },
    { id: 7, name: 'Honkai Star Rail', icon: '🚂', desc: 'Oneiric Shard' },
    { id: 8, name: 'Arena of Valor', icon: '🛡️', desc: 'Voucher AOV' },
    { id: 9, name: 'League of Legends', icon: '🏆', desc: 'Riot Points' },
    { id: 10, name: 'Clash of Clans', icon: '👑', desc: 'Gems COC' }
];

// Data Paket untuk setiap game
const packages = {
    1: [
        { amount: '100 Diamond', price: 25000 },
        { amount: '250 Diamond', price: 62000 },
        { amount: '500 Diamond', price: 120000 },
        { amount: '1000 Diamond', price: 235000 },
        { amount: '2000 Diamond', price: 465000 },
        { amount: '3000 Diamond', price: 695000 }
    ],
    2: [
        { amount: '100 Diamond', price: 15000 },
        { amount: '300 Diamond', price: 42000 },
        { amount: '500 Diamond', price: 68000 },
        { amount: '1000 Diamond', price: 135000 },
        { amount: '2000 Diamond', price: 268000 }
    ],
    3: [
        { amount: '60 UC', price: 15000 },
        { amount: '325 UC', price: 75000 },
        { amount: '660 UC', price: 150000 },
        { amount: '1800 UC', price: 400000 },
        { amount: '3850 UC', price: 850000 }
    ],
    4: [
        { amount: '60 Genesis', price: 16000 },
        { amount: '330 Genesis', price: 79000 },
        { amount: '1090 Genesis', price: 249000 },
        { amount: '2240 Genesis', price: 489000 }
    ],
    5: [
        { amount: '475 VP', price: 50000 },
        { amount: '1000 VP', price: 100000 },
        { amount: '2050 VP', price: 200000 },
        { amount: '3650 VP', price: 350000 }
    ]
};

// State Management
let selectedGame = null;
let selectedPackage = null;
let selectedPayment = null;
let currentPackagePrice = 0;

// Render Games to Grid
function renderGames(gamesToRender = games) {
    const grid = document.getElementById('gamesGrid');
    
    if (!grid) return;

    grid.innerHTML = gamesToRender.map(game => `
        <div class="game-card" onclick="openTopup(${game.id}, '${game.name}')">
            <div class="game-image">${game.icon}</div>
            <div class="game-info">
                <h3>${game.name}</h3>
                <p>${game.desc}</p>
                <button>Top Up Sekarang</button>
            </div>
        </div>
    `).join('');
}

// Open Top Up Modal
function openTopup(gameId, gameName) {
    selectedGame = gameId;
    const modal = document.getElementById('topupModal');
    const modalTitle = document.getElementById('modalTitle');
    
    modalTitle.textContent = `Top Up ${gameName}`;
    modal.style.display = 'block';
    
    // Load packages for selected game
    const packageList = packages[gameId] || packages[1];
    const packagesGrid = document.getElementById('packagesGrid');
    
    packagesGrid.innerHTML = packageList.map((pkg, index) => `
        <div class="package-item" onclick="selectPackage(${index}, ${pkg.price})">
            <div class="amount">${pkg.amount}</div>
            <div class="price">Rp ${pkg.price.toLocaleString('id-ID')}</div>
        </div>
    `).join('');

    // Reset selections
    selectedPackage = null;
    selectedPayment = null;
    currentPackagePrice = 0;
    document.getElementById('totalPrice').textContent = '0';
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('topupModal');
    modal.style.display = 'none';
    
    // Reset form
    const form = document.getElementById('topupForm');
    if (form) {
        form.reset();
    }
    
    // Reset selections
    selectedPackage = null;
    selectedPayment = null;
    currentPackagePrice = 0;
}

// Select Package
function selectPackage(index, price) {
    // Remove previous selection
    document.querySelectorAll('.package-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    // Add selection to clicked item
    const packageItems = document.querySelectorAll('.package-item');
    if (packageItems[index]) {
        packageItems[index].classList.add('selected');
    }
    
    selectedPackage = index;
    currentPackagePrice = price;
    updateTotal();
}

// Update Total Price
function updateTotal() {
    const totalElement = document.getElementById('totalPrice');
    if (totalElement) {
        totalElement.textContent = currentPackagePrice.toLocaleString('id-ID');
    }
}

// Handle Payment Method Selection
function setupPaymentMethods() {
    const paymentMethods = document.getElementById('paymentMethods');
    
    if (!paymentMethods) return;

    paymentMethods.addEventListener('click', (e) => {
        if (e.target.classList.contains('payment-method')) {
            // Remove previous selection
            document.querySelectorAll('.payment-method').forEach(method => {
                method.classList.remove('selected');
            });
            
            // Add selection
            e.target.classList.add('selected');
            selectedPayment = e.target.dataset.method;
        }
    });
}

// Handle Form Submission
function setupFormSubmission() {
    const form = document.getElementById('topupForm');
    
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validate selections
        if (selectedPackage === null) {
            alert('Mohon pilih paket terlebih dahulu!');
            return;
        }
        
        if (!selectedPayment) {
            alert('Mohon pilih metode pembayaran!');
            return;
        }

        // Get form data
        const userId = document.getElementById('userId').value;
        const serverId = document.getElementById('serverId').value;
        
        // Show success message
        const message = `
Top Up Berhasil! 🎉

User ID: ${userId}
${serverId ? `Server/Zone: ${serverId}` : ''}
Total Pembayaran: Rp ${currentPackagePrice.toLocaleString('id-ID')}
Metode Pembayaran: ${selectedPayment.toUpperCase()}

Terima kasih sudah berbelanja di GameStore!
Diamond/UC akan segera masuk ke akun Anda dalam 1-5 menit.
        `.trim();
        
        alert(message);
        closeModal();
    });
}

// Search Functionality
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            renderGames(games);
            return;
        }
        
        const filteredGames = games.filter(game => 
            game.name.toLowerCase().includes(searchTerm) ||
            game.desc.toLowerCase().includes(searchTerm)
        );
        
        renderGames(filteredGames);
    });
}

// Close modal when clicking outside
function setupModalClose() {
    const modal = document.getElementById('topupModal');
    
    if (!modal) return;

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

// Initialize App
function init() {
    // Render games on page load
    renderGames();
    
    // Setup event listeners
    setupPaymentMethods();
    setupFormSubmission();
    setupSearch();
    setupModalClose();
    
    console.log('GameStore initialized successfully! 🎮');
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}