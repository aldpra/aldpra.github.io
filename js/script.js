// ===== 1. MENU HAMBURGER (LAYAR HP) =====
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// ===== 2. GARIS AKTIF NAVBAR SAAT SCROLL =====
const sections = [
    { id: "portfolio", nav: "portfolio" },
    { id: "about", nav: "about" },
    { id: "projects", nav: "portfolio" },
    { id: "services", nav: "services" },
    { id: "contact", nav: "contact" }
];

window.addEventListener("scroll", function () {
    const scrollPos = window.scrollY + 180;
    let activeNav = "portfolio";

    sections.forEach(function (item) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
            activeNav = item.nav;
        }
    });

    navLinks.forEach(function (link) {
        if (link.dataset.section === activeNav) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
});

// ===== 3. TOMBOL SALIN EMAIL DI FOOTER =====
const copyEmailBtn = document.getElementById("copy-email");

copyEmailBtn.addEventListener("click", function () {
    const email = copyEmailBtn.dataset.email;

    navigator.clipboard.writeText(email).then(function () {
        copyEmailBtn.textContent = "Email Copied ✓";
        setTimeout(function () {
            copyEmailBtn.textContent = "Copy Email";
        }, 2000);
    });
});

// ===== 4. MODAL POPUP DETAIL PROYEK =====
const projectData = {
    appsheet: {
        tag: "[PROJECT_01] // APPSHEET",
        title: "Monitoring Stok (AppSheet)",
        desc: "Aplikasi pencatatan barang masuk dan keluar dengan lookup satuan serta kategori otomatis, lengkap dengan ringkasan 3 produk dan kategori terlaris.",
        tools: ["AppSheet", "Google Sheets", "Inventory Data", "Reporting"]
    },
    analytics: {
        tag: "[PROJECT_02] // DATA ANALYTICS",
        title: "Analisis Data (Excel & Tableau)",
        desc: "Pengolahan dan visualisasi data menggunakan PivotTable, Power Query, fungsi QUERY Google Sheets, serta dashboard interaktif di Tableau untuk membantu pembacaan performa.",
        tools: ["Microsoft Excel", "Power Query", "Tableau", "Google Sheets"]
    },
    iot: {
        tag: "[PROJECT_03] // IOT PROTOTYPE",
        title: "GPS Tracker (ESP32 & Telegram)",
        desc: "Prototipe pelacak lokasi berbasis mikrokontroler ESP32 yang terhubung ke bot Telegram untuk membalas koordinat perangkat secara otomatis saat diperintah.",
        tools: ["ESP32", "C Programming", "GPS Module", "Telegram Bot"]
    }
};

const modal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");
const modalTag = document.getElementById("modal-tag");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalTools = document.getElementById("modal-tools");
const projectCards = document.querySelectorAll(".project-card");

function openProjectModal(key) {
    const data = projectData[key];
    if (!data) return;

    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;

    modalTools.innerHTML = "";
    data.tools.forEach(function (tool) {
        const span = document.createElement("span");
        span.textContent = tool;
        modalTools.appendChild(span);
    });

    modal.classList.add("open");
}

function closeProjectModal() {
    modal.classList.remove("open");
}

projectCards.forEach(function (card) {
    card.addEventListener("click", function () {
        openProjectModal(card.dataset.project);
    });

    card.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openProjectModal(card.dataset.project);
        }
    });
});

modalClose.addEventListener("click", closeProjectModal);

modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        closeProjectModal();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeProjectModal();
    }
});

// ===== 5. TAHUN COPYRIGHT OTOMATIS =====
document.getElementById("tahun").textContent = new Date().getFullYear();
