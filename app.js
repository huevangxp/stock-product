// ===================== DATA STORE & PERSISTENCE =====================
const STORAGE_KEY = 'DHSTORE_DATA';

const defaultData = {
    products: [
        {id:1,name:"Wireless Headphones",sku:"SKU-001",category:"Electronics",buyPrice:900000,sellPrice:1800000,stock:120,minStock:20,unit:"pcs",desc:"Bluetooth over-ear headphones"},
        {id:2,name:"USB-C Hub 7-in-1",sku:"SKU-002",category:"Electronics",buyPrice:360000,sellPrice:800000,stock:85,minStock:15,unit:"pcs",desc:"Multi-port USB-C hub"},
        {id:3,name:"Mechanical Keyboard",sku:"SKU-003",category:"Electronics",buyPrice:1100000,sellPrice:2400000,stock:42,minStock:10,unit:"pcs",desc:"RGB mechanical keyboard"},
        {id:4,name:"Office Chair",sku:"SKU-004",category:"Furniture",buyPrice:2400000,sellPrice:5000000,stock:18,minStock:5,unit:"pcs",desc:"Ergonomic office chair"},
        {id:5,name:"Standing Desk",sku:"SKU-005",category:"Furniture",buyPrice:3600000,sellPrice:7000000,stock:9,minStock:5,unit:"pcs",desc:"Electric standing desk"},
        {id:6,name:"LED Desk Lamp",sku:"SKU-006",category:"Electronics",buyPrice:240000,sellPrice:600000,stock:7,minStock:20,unit:"pcs",desc:"Dimmable LED desk lamp"},
        {id:7,name:"Notebook A4",sku:"SKU-007",category:"Stationery",buyPrice:40000,sellPrice:120000,stock:350,minStock:50,unit:"pcs",desc:"A4 lined notebook"},
        {id:8,name:"Ballpen Set 10pc",sku:"SKU-008",category:"Stationery",buyPrice:30000,sellPrice:100000,stock:420,minStock:100,unit:"set",desc:"10-piece ballpen set"},
        {id:9,name:"Water Bottle 1L",sku:"SKU-009",category:"Lifestyle",buyPrice:120000,sellPrice:340000,stock:3,minStock:25,unit:"pcs",desc:"Stainless steel water bottle"},
        {id:10,name:"Webcam HD 1080p",sku:"SKU-010",category:"Electronics",buyPrice:600000,sellPrice:1400000,stock:55,minStock:10,unit:"pcs",desc:"Full HD webcam with mic"},
    ],
    purchases: [
        {id:1,productId:1,quantity:50,unitCost:900000,totalCost:45000000,date:'2026-02-18',supplier:"TechSource Ltd",notes:""},
        {id:2,productId:2,quantity:30,unitCost:360000,totalCost:10800000,date:'2026-02-23',supplier:"GlobalTech",notes:""},
        {id:3,productId:7,quantity:200,unitCost:40000,totalCost:8000000,date:'2026-02-28',supplier:"PaperWorks Co",notes:"Bulk order"},
        {id:4,productId:3,quantity:20,unitCost:1100000,totalCost:22000000,date:'2026-03-05',supplier:"TechSource Ltd",notes:""},
        {id:5,productId:8,quantity:300,unitCost:30000,totalCost:9000000,date:'2026-03-10',supplier:"PaperWorks Co",notes:""},
        {id:6,productId:4,quantity:10,unitCost:2400000,totalCost:24000000,date:'2026-03-15',supplier:"FurniMax",notes:""},
        {id:7,productId:10,quantity:25,unitCost:600000,totalCost:15000000,date:'2026-03-22',supplier:"TechSource Ltd",notes:""},
        {id:8,productId:5,quantity:5,unitCost:3600000,totalCost:18000000,date:'2026-03-30',supplier:"FurniMax",notes:""},
        {id:9,productId:1,quantity:30,unitCost:880000,totalCost:26400000,date:'2026-04-05',supplier:"TechSource Ltd",notes:"Discount batch"},
        {id:10,productId:9,quantity:20,unitCost:120000,totalCost:2400000,date:'2026-04-12',supplier:"LifeGoods",notes:""},
        {id:11,productId:6,quantity:15,unitCost:240000,totalCost:3600000,date:'2026-04-14',supplier:"LightCo",notes:""},
        {id:12,productId:2,quantity:20,unitCost:350000,totalCost:7000000,date:'2026-04-16',supplier:"GlobalTech",notes:""},
    ],
    sales: [
        {id:1,productId:1,quantity:8,unitPrice:1800000,totalRevenue:14400000,date:'2026-02-20',customer:"ABC Corp",notes:""},
        {id:2,productId:2,quantity:12,unitPrice:800000,totalRevenue:9600000,date:'2026-02-23',customer:"TechStart",notes:""},
        {id:3,productId:7,quantity:80,unitPrice:120000,totalRevenue:9600000,date:'2026-02-28',customer:"EduHub",notes:""},
        {id:4,productId:3,quantity:5,unitPrice:2400000,totalRevenue:12000000,date:'2026-03-04',customer:"Game Zone",notes:""},
        {id:5,productId:8,quantity:150,unitPrice:100000,totalRevenue:15000000,date:'2026-03-08',customer:"EduHub",notes:"Bulk"},
        {id:6,productId:4,quantity:4,unitPrice:5000000,totalRevenue:20000000,date:'2026-03-12',customer:"OfficeNow",notes:""},
        {id:7,productId:10,quantity:10,unitPrice:1400000,totalRevenue:14000000,date:'2026-03-20',customer:"Remote Inc",notes:""},
        {id:8,productId:1,quantity:15,unitPrice:1800000,totalRevenue:27000000,date:'2026-03-25',customer:"TechStart",notes:""},
        {id:9,productId:5,quantity:2,unitPrice:7000000,totalRevenue:14000000,date:'2026-03-30',customer:"DesignCo",notes:""},
        {id:10,productId:9,quantity:5,unitPrice:340000,totalRevenue:1700000,date:'2026-04-01',customer:"FitLife",notes:""},
        {id:11,productId:2,quantity:8,unitPrice:800000,totalRevenue:6400000,date:'2026-04-05',customer:"Remote Inc",notes:""},
        {id:12,productId:6,quantity:3,unitPrice:600000,totalRevenue:1800000,date:'2026-04-07',customer:"HomeWork",notes:""},
        {id:13,productId:3,quantity:7,unitPrice:2500000,totalRevenue:17500000,date:'2026-04-11',customer:"Game Zone",notes:""},
        {id:14,productId:1,quantity:10,unitPrice:1800000,totalRevenue:18000000,date:'2026-04-14',customer:"ABC Corp",notes:""},
        {id:15,productId:7,quantity:50,unitPrice:120000,totalRevenue:6000000,date:'2026-04-16',customer:"SchoolPro",notes:""},
        {id:16,productId:10,quantity:6,unitPrice:1400000,totalRevenue:8400000,date:'2026-04-17',customer:"StartupHub",notes:""},
        {id:17,productId:2,quantity:5,unitPrice:860000,totalRevenue:4300000,date:'2026-04-18',customer:"TechStart",notes:"Promo"},
    ],
    nextId: { product: 11, purchase: 13, sale: 18 }
};

// Initialize or Load Data
let appData = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultData;

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
}

// ===================== TRANSLATIONS (LAO) =====================
const i18n = {
    brand: "DHStock",
    systemName: "ລະບົບຄຸ້ມຄອງສາງ",
    main: "ເມນູຫຼັກ",
    transactions: "ທຸລະກຳ",
    analytics: "ການວິເຄາະ",
    dashboard: "ໜ້າຫຼັກ",
    products: "ສິນຄ້າ",
    stock: "ຈຳນວນສິນຄ້າ",
    purchases: "ການສັ່ງຊື້",
    sales: "ການຂາຍ",
    reports: "ລາຍງານ",
    admin: "ຜູ້ດູແລ",
    revenue: "ລາຍຮັບທັງໝົດ",
    profit: "ກຳໄລ",
    inventoryValue: "ມູນຄ່າສາງ",
    lowStock: "ສິນຄ້າໃກ້ໝົດ",
    recentTrans: "ທຸລະກຳຫຼ້າສຸດ",
    date: "ວັນທີ",
    type: "ປະເພດ",
    product: "ສິນຄ້າ",
    qty: "ຈຳນວນ",
    amount: "ຍອດລວມ",
    sku: "ລະຫັດ (SKU)",
    category: "ໝວດໝູ່",
    buyPrice: "ລາຄາຊື້",
    sellPrice: "ລາຄາຂາຍ",
    margin: "ກຳໄລ (%)",
    status: "ສະຖານະ",
    actions: "ຈັດການ",
    add: "+ ເພີ່ມ",
    search: "ຄົ້ນຫາ...",
    allCats: "ທຸກໝວດໝູ່",
    inStock: "ມີໃນສາງ",
    lowStockStatus: "ສິນຄ້າໜ້ອຍ",
    outOfStock: "ສິນຄ້າໝົດ",
    supplier: "ຜູ້ສະໜອງ",
    customer: "ລູກຄ້າ",
    unitCost: "ຕົ້ນທຶນ/ໜ່ວຍ",
    total: "ລວມທັງໝົດ",
    notes: "ໝາຍເຫດ",
    record: "ບັນທຶກ",
    history: "ປະຫວັດ",
    weekly: "ລາຍອາທິດ",
    monthly: "ລາຍເດືອນ",
    yearly: "ລາຍປີ",
    export: "ສົ່ງອອກ / ພິມ",
    edit: "ແກ້ໄຂ",
    del: "ລຶບ",
    save: "ບັນທຶກ",
    cancel: "ຍົກເລີກ",
    minLevel: "ລະດັບຕ່ຳສຸດ",
    unit: "ຫົວໜ່ວຍ",
    desc: "ລາຍລະອຽດ",
    lowStockAlert: "⚠️ ມີສິນຄ້າບາງລາຍການໃກ້ຈະໝົດແລ້ວ. ກະລຸນາກວດສອບ ແລະ ສັ່ງຊື້ຕື່ມ.",
    confirmDel: "ທ່ານແນ່ໃຈບໍ່ວ່າຕ້ອງການລຶບລາຍການນີ້?",
    confirmLogout: "ທ່ານແນ່ໃຈບໍ່ວ່າຕ້ອງການອອກຈາກລະບົບ?",
    confirmLogoutTitle: "ອອກຈາກລະບົບ",
    confirmLogoutText: "ທ່ານຕ້ອງການອອກຈາກລະບົບໃນເວລານີ້ແທ້ບໍ່?",
};

// ===================== UTILITIES =====================
const fmt = d => d.toISOString().split('T')[0];
const fmtCurrency = n => (+n).toLocaleString() + ' ₭';
const fmtNum = n => (+n).toLocaleString();

function getProduct(id) { return appData.products.find(p => p.id == id); }

function getStockStatus(p) {
    if (p.stock <= 0) return { label: i18n.outOfStock, cls: 'red' };
    if (p.stock <= p.minStock) return { label: i18n.lowStockStatus, cls: 'amber' };
    return { label: i18n.inStock, cls: 'green' };
}

function updateLowStockBadge() {
    const lowStockCount = appData.products.filter(p => p.stock <= p.minStock).length;
    const badge = document.getElementById('lowStockBadge');
    if (badge) {
        if (lowStockCount > 0) {
            badge.style.display = '';
            badge.textContent = `${lowStockCount} ${i18n.lowStockStatus}`;
        } else {
            badge.style.display = 'none';
        }
    }
}

// ===================== AUTHENTICATION = :root =====================
function checkAuth() {
    const isLoggedIn = localStorage.getItem('DHSTORE_AUTH') === 'true';
    const isLoginPage = window.location.pathname.endsWith('login.html');
    
    if (!isLoggedIn && !isLoginPage) {
        window.location.href = 'login.html';
    }
}

function handleLogout() {
    showConfirm(i18n.confirmLogoutTitle, i18n.confirmLogoutText, () => {
        localStorage.removeItem('DHSTORE_AUTH');
        window.location.href = 'login.html';
    });
}

function showConfirm(title, text, onConfirm) {
    const overlay = document.createElement('div');
    overlay.className = 'alert-overlay';
    overlay.innerHTML = `
        <div class="alert-card">
            <div class="alert-icon">🚪</div>
            <div class="alert-title">${title}</div>
            <div class="alert-text">${text}</div>
            <div class="alert-btns">
                <button class="btn btn-ghost" id="confirmCancel">${i18n.cancel}</button>
                <button class="btn btn-primary" id="confirmOk">${i18n.save}</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);

    // Trigger animation
    setTimeout(() => overlay.classList.add('open'), 10);

    const close = () => {
        overlay.classList.remove('open');
        setTimeout(() => overlay.remove(), 300);
    };

    overlay.querySelector('#confirmCancel').onclick = close;
    overlay.querySelector('#confirmOk').onclick = () => {
        onConfirm();
        close();
    };
}

// Check auth immediately
checkAuth();

// Navigation Logic (for separate files)
function toggleSidebar() {
    const sb = document.getElementById('sidebar');
    sb.classList.toggle('open');
}

// Close sidebar on navigate or click outside
document.addEventListener('click', (e) => {
    const sb = document.getElementById('sidebar');
    const toggle = document.querySelector('.menu-toggle');
    if (window.innerWidth <= 768 && sb.classList.contains('open')) {
        if (!sb.contains(e.target) && !toggle.contains(e.target)) {
            sb.classList.remove('open');
        }
    }
});

function initNavigation() {
    const path = window.location.pathname;
    const page = path.split('/').pop().replace('.html', '') || 'index';
    
    document.querySelectorAll('.nav-item').forEach(item => {
        const itemPage = item.getAttribute('href').replace('.html', '');
        if (page === itemPage || (page === 'index' && itemPage === 'index')) {
            item.classList.add('active');
        }
    });

    updateLowStockBadge();
}

// Side-effect: Init on load
window.addEventListener('DOMContentLoaded', initNavigation);
