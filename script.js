const profileData = {
    name: "Ambarukmo",
    bio: "Ambarukmo is a historic",
    image: "./profile.png"
};

const linksData = [
    {
        title: "Github",
        url: "https://github.com/panntod",
        icon: "fa-brands fa-github"
    },
    {
        title: "LinkedIn",
        url: "https://linkedin.com/in/pandhu-arya",
        icon: "fa-brands fa-linkedin"
    },
        {
        title: "Contact Me",
        url: "mailto:ambarukmo.sigma@gmail.com",
        icon: "fa-solid fa-envelope"
    },
];

const profileContainer = document.getElementById("profile-container");
const linksContainer = document.getElementById("links-container");

document.title = `Linktree - ${profileData.name}`;

profileContainer.innerHTML = `
    <img
        src="${profileData.image}" 
        class="avatar" 
        widht="100"
        height="100"
        alt="foto - ${profileData.name}">
    </img>
    <h1 class="name">${profileData.name}</h1>
    <p class="bio">${profileData.bio}</p>
`;

linksData.forEach(link => {
    const anchor = document.createElement("a");
    anchor.href = link.url;
    anchor.classname = link?.highlight ? 'link-card highlight' : 'link-card';

    if (!link.url.startsWith("mailto:")) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
    }

    anchor.innerHTML = `
        <i class="${link.icon}"></i>
        <span>${link.title}</span>
    `;

    linksContainer.appendChild(anchor); 
});

document.getElementById("year").textContent = new Date().getFullYear();

const themeToggleButton = document.getElementById("theme-toggle");
const themeIcon = themeToggleButton.querySelector("i");
const body = document.body;

if (localStorage.getItem("theme") === "dark") { 
    body.classList.add("dark-mode");
    themeIcon.classList.replace("fa-moon", "fa-sun")
}

themeToggleButton.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    const isDarkTheme = body.classList.contains("dark-mode");

    if(isDarkTheme) {
        themeIcon.classList.replace("fa-moon", "fa-sun");
        localStorage.setItem("theme", "dark");
    } else {
        themeIcon.classList.replace("fa-sun", "fa-moon");
        localStorage.setItem("theme", "light");
    }
})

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