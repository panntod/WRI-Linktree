const profileData = {
  name: "Pandhu Arya",
  bio: "Frontend Developer & Web Mentor 🚀<br>Berbagi tips ngoding setiap hari.",
  avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Felix",
};

const linksData = [
  {
    title: "GitHub Portfolio",
    url: "https://github.com",
    icon: "fa-brands fa-github",
    highlight: false,
  },
  {
    title: "LinkedIn Profile",
    url: "https://linkedin.com",
    icon: "fa-brands fa-linkedin",
    highlight: false,
  },
  {
    title: "Instagram",
    url: "https://instagram.com",
    icon: "fa-brands fa-instagram",
    highlight: false,
  },
  {
    title: "YouTube Channel",
    url: "https://youtube.com",
    icon: "fa-brands fa-youtube",
    highlight: false,
  },
  {
    title: "Kolaborasi / Kontak Email",
    url: "mailto:email@contoh.com",
    icon: "fa-solid fa-envelope",
    highlight: true, // Tombol dengan warna aksen
  },
];

// ==========================================
// 2. RENDER DATA KE HTML (DOM Manipulation)
// ==========================================

// Render Profil
const profileContainer = document.getElementById("profile-container");
document.title = `LinkTree - ${profileData.name}`; // Update judul tab browser otomatis

profileContainer.innerHTML = `
  <img src="${profileData.avatar}" alt="Foto Profil ${profileData.name}" class="avatar">
  <h1 class="name">${profileData.name}</h1>
  <p class="bio">${profileData.bio}</p>
`;

// Render Daftar Link
const linksContainer = document.getElementById("links-container");

linksData.forEach((link) => {
  // Buat elemen <a> baru
  const anchor = document.createElement("a");
  anchor.href = link.url;
  anchor.className = link.highlight ? "link-card highlight" : "link-card";

  // Buka di tab baru kecuali untuk link email (mailto:)
  if (!link.url.startsWith("mailto:")) {
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
  }

  // Isi icon dan teks ke dalam <a>
  anchor.innerHTML = `
    <i class="${link.icon}"></i>
    <span>${link.title}</span>
  `;

  // Masukkan ke dalam section .links
  linksContainer.appendChild(anchor);
});

// ==========================================
// 3. FITUR INTERAKTIF (Tahun, Tema, Share)
// ==========================================

// Set tahun otomatis di footer
document.getElementById("year").textContent = new Date().getFullYear();

// Dark / Light Mode
const themeToggleBtn = document.getElementById("theme-toggle");
const themeIcon = themeToggleBtn.querySelector("i");
const body = document.body;

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  body.classList.add("dark-mode");
  themeIcon.classList.replace("fa-moon", "fa-sun");
}

themeToggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  const isDark = body.classList.contains("dark-mode");

  if (isDark) {
    themeIcon.classList.replace("fa-moon", "fa-sun");
    localStorage.setItem("theme", "dark");
  } else {
    themeIcon.classList.replace("fa-sun", "fa-moon");
    localStorage.setItem("theme", "light");
  }
});

// Copy Link & Toast Notification
const shareBtn = document.getElementById("share-btn");
const toast = document.getElementById("toast");

shareBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(window.location.href).then(() => {
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  });
});
