const avatarMini = document.getElementById("avatarMini");
const zoomOverlay = document.getElementById("zoomOverlay");
const zoomImage = document.getElementById("zoomImage");

// klik untuk zoom fullscreen
avatarMini.addEventListener("click", () => {
  zoomImage.src = avatarMini.querySelector("img").src;
  zoomOverlay.classList.remove("opacity-0", "pointer-events-none");
  zoomImage.classList.remove("scale-90");
  zoomImage.classList.add("scale-100");
});

// klik overlay untuk close
zoomOverlay.addEventListener("click", () => {
  zoomOverlay.classList.add("opacity-0", "pointer-events-none");
  zoomImage.classList.remove("scale-100");
  zoomImage.classList.add("scale-90");
});

/***********************
 * DATA (base)
 ***********************/
const DATA = {
  owner: {
    name: "Abimanyu Okysaputra Rachman",
    role: "Software Engineer • IT Business Analyst at PT. Pelayaran Bahtera Adhiguna",
    location: "Depok, Indonesia",
    // tagline:
    //   "Membangun layanan backend dan arsitektur yang handal untuk skala produksi.",
    years: 3,
    stackShort: "Laravel · React · Python",
    // availability: "Open",
    // rate: "Negotiable",
    github: "iemnothin", // used for GitHub API fetch
    // contacts: [
    //   {
    //     type: "Email",
    //     value: "okysaputraa10@gmail.com",
    //     href: "mailto:okysaputraa10@gmail.com",
    //   },
    //   {
    //     type: "GitHub",
    //     value: "github.com/iemnothin",
    //     href: "https://github.com/iemnothin",
    //   },
    //   {
    //     type: "LinkedIn",
    //     value: "linkedin.com/in/abimanyu-okysaputra",
    //     href: "https://www.linkedin.com/in/abimanyu-okysaputra/",
    //   },
    //   {
    //     type: "Website",
    //     value: "abimanyu.abiila.com",
    //     href: "https://abimanyu.abiila.com",
    //   },
    // ],
    contacts: [
      {
        name: "Email",
        icon: "https://cdn.jsdelivr.net/npm/heroicons@2.2.0/24/outline/envelope.svg",
        link: "mailto:okysaputraa10@gmail.com",
      },
      {
        name: "GitHub",
        icon: "https://raw.githubusercontent.com/devicons/devicon/refs/heads/master/icons/github/github-original.svg",
        link: "https://github.com/iemnothin/",
      },
      {
        name: "LinkedIn",
        icon: "https://raw.githubusercontent.com/devicons/devicon/refs/heads/master/icons/linkedin/linkedin-original.svg",
        link: "https://www.linkedin.com/in/abimanyu-okysaputra/",
      },
      {
        name: "Website",
        icon: "https://cdn.jsdelivr.net/npm/heroicons@2.2.0/24/outline/globe-alt.svg",
        link: "https://abimanyu.abiila.com",
      },
    ],
  },
  skills: [
    {
      name: "Laravel",
      icon: "https://raw.githubusercontent.com/devicons/devicon/refs/tags/v2.17.0/icons/laravel/laravel-original.svg",
    },
    {
      name: "ReactJS",
      icon: "https://raw.githubusercontent.com/devicons/devicon/refs/tags/v2.17.0/icons/react/react-original.svg",
    },
    {
      name: "Python",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    },
    {
      name: "Docker",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    },
    {
      name: "Git",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    },
  ],
  projects: [
    {
      title: "Consulting Final Year Project [Doosenku App] ",
      desc: "Chat, Scheduling, and Monitoring Final Year Project for Students of FMIPA Universitas Pakuan.",
      tech: ["Laravel", "MySQL", "WebSocket"],
      link: "https://doosenku.abiila.com",
    },
    {
      title: "Digital Plant Taxonomy WEB GIS Based [Botanica App]",
      desc: "Plant taxonomy encyclopedia from 4 gardens.",
      tech: ["Laravel", "MySQL", "OpenStreetMap"],
      link: "https://botanica.abiila.com",
    },
    {
      title: "Forecasting Dashboard",
      desc: "Model forecasting dengan Prophet dan FastAPI.",
      tech: ["Python", "Prophet", "FastAPI"],
      link: "https://airforecast.abiila.com",
    },
  ],
  experience: [
    {
      role: "IT Business Analyst — PT. Pelayaran Bahtera Adhiguna",
      period: "Januari 2025 — Sekarang",
      desc: "Menganalisis kebutuhan sistem, memeriksa bug / error yang terjadi pada sistem, melakukan koordinasi dengan klien dan programmer terkait dengan maintenance dan pengembangan aplikasi Planned Management System (PMS) PLN BAg.",
    },
    {
      role: "Freelance Fullstack Developer - ICT FMIPA Universitas Pakuan",
      period: "Agustus 2024 - Desember 2024",
      desc: "Pengerjaan aplikasi custom Doosenku / bimbingan skripsi dan praktik lapang untuk mahasiswa FMIPA Universitas Pakuan. Terdapat fitur chat, scheduling, timeline todo, dan timeline penelitian.",
    },
    {
      role: "Entry Data - PT Automata Info Nusantara",
      period: "Maret 2024 - Juli 2024",
      desc: "Pengerjaan entry data kapal untuk klien PT Pelayaran Bahtera Adhiguna sebagai klien PT Automata Info Nusantara.",
    },
    {
      role: "Junior Programmer — PT Setiajaya Toyota",
      period: "Oktober - Desember 2023",
      desc: "Membangun modul marketing dalam SAP menggunakan Codeigniter 4 dan SQL Server Management Studio (SSMS) di Departemen IT, PT Setiajaya Toyota.",
    },
  ],
};

/***********************
 * RENDERING HELPERS
 ***********************/
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function renderHeaderAndMeta() {
  $("#ownerName").textContent =
    DATA.owner.name.split(" ")[3] || DATA.owner.name;
  $("#ownerFull").textContent = DATA.owner.name;
  $("#ownerSubtitle").textContent = DATA.owner.role;
  $("#locationChip").textContent = DATA.owner.location;
  // $("#heroTitle").textContent = "Engineering robust systems that scale";
  // $("#heroSub").textContent = DATA.owner.tagline;
  $("#yearsExp").textContent = DATA.owner.years;
  $("#stackShort").textContent = DATA.owner.stackShort;
  $("#year").textContent = new Date().getFullYear();
}

// function renderContacts() {
//   const root = $("#contacts");
//   root.innerHTML = "";
//   DATA.owner.contacts.forEach((c) => {
//     const a = document.createElement("a");
//     a.className =
//       "flex items-center gap-3 px-3 py-2 rounded-md bg-white/3 dark:bg-white/3 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 transition contact-item";
//     a.href = c.href || "#";
//     a.target = "_blank";
//     a.innerHTML = `<div class="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mono text-sm">${c.type[0]}</div><div class="flex-1 text-sm"><div class="font-semibold">${c.type}</div><div class="text-xs text-gray-500 dark:text-gray-400">${c.value}</div></div>`;
//     root.appendChild(a);

//     // double click to copy text
//     a.addEventListener("dblclick", (e) => {
//       e.preventDefault();
//       const text = c.href || c.value || `${c.type} ${c.value}`;
//       navigator.clipboard &&
//         navigator.clipboard.writeText(text).then(() => {
//           alert(`Copied: ${text}`);
//         });
//     });
//   });
// }

function renderAvatar() {
  const avatarEl = $("#avatar");
  const photoURL =
    "https://media.licdn.com/dms/image/v2/D5616AQFqd_HC90vMFQ/profile-displaybackgroundimage-shrink_350_1400/profile-displaybackgroundimage-shrink_350_1400/0/1696686151077?e=1764201600&v=beta&t=gmKlL8qwk65xwyoD1v-TkmduVSfKpIJ7ZM8UbIA3CiI";

  // jika ingin tetap background gradient di belakang foto:
  avatarEl.style.backgroundImage = `linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.14)), url('${photoURL}')`;
  avatarEl.style.backgroundSize = "cover";
  avatarEl.style.backgroundPosition = "center";

  avatarEl.setAttribute("aria-hidden", "false");
}

function renderContacts() {
  const root = document.getElementById("contacts");
  root.innerHTML = "";
  DATA.owner.contacts.forEach((contact) => {
    const el = document.createElement("div");
    el.className = "flex flex-col items-center gap-1 text-center";
    el.innerHTML = `
      <a href="${
        contact.link || "#"
      }" target="_blank" class="flex flex-col items-center gap-1 text-center">
        <img src="${contact.icon}" alt="${
      contact.name
    }" class="contact-icon filter dark:invert" />
        <span class="text-xs text-gray-600 dark:text-gray-300">${
          contact.name
        }</span>
      </a>
    `;
    root.appendChild(el);
  });
}

function renderSkills() {
  const root = document.getElementById("skills");
  root.innerHTML = "";
  DATA.skills.forEach((skill) => {
    const el = document.createElement("div");
    el.className = "flex flex-col items-center gap-1 text-center";
    el.innerHTML = `
            <img src="${skill.icon}" alt="${skill.name}" class="skill-icon" />
            <span class="text-xs text-gray-600 dark:text-gray-300">${skill.name}</span>
          `;
    root.appendChild(el);
  });
}

function renderProjects(list) {
  const root = $("#projects");
  root.innerHTML = "";
  (list || DATA.projects).forEach((p) => {
    const el = document.createElement("article");
    el.className =
      "bg-white/5 dark:bg-white/3 rounded-xl p-4 border border-white/3 card-tilt reveal";
    el.innerHTML = `<h3 class="font-semibold">${
      p.title
    }</h3><p class="text-sm text-gray-600 dark:text-gray-300 mt-2">${
      p.desc
    }</p><div class="text-xs mono text-gray-500 mt-3">${(p.tech || []).join(
      " · "
    )}</div><div class="mt-3 flex justify-end gap-2"><a class="px-3 py-1 rounded-md border border-gray-200 dark:border-gray-700 text-xs" href="${
      p.link || "#"
    }" target="_blank">Visit</a></div>`;
    root.appendChild(el);

    // tilt effect: slight rotation based on mouse pos
    el.addEventListener("mousemove", (ev) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = ev.clientX - cx;
      const dy = ev.clientY - cy;
      const rx = -dy / 30;
      const ry = dx / 30;

      el.style.transform = `
              perspective(600px)
              rotateX(${rx}deg)
              rotateY(${ry}deg)
              scale(1.02)
            `;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = `
              perspective(600px)
              rotateX(0deg)
              rotateY(0deg)
              scale(1)
            `;
    });
  });
}

function renderExperience() {
  const root = $("#experience");
  root.innerHTML = "";
  DATA.experience.forEach((e) => {
    const el = document.createElement("div");
    el.className =
      "p-3 rounded-md bg-white/3 dark:bg-gray-800 border border-dashed border-white/6";
    el.innerHTML = `<div class="font-semibold mono">${e.role} <small class="text-xs text-gray-500 dark:text-gray-400"> — ${e.period}</small></div><div class="text-sm text-gray-600 dark:text-gray-300 mt-1">${e.desc}</div>`;
    root.appendChild(el);
  });
}

/***********************
 * THEME + TOGGLE + GLOW ADAPTIVE + AUTO TIME
 ***********************/
const root = document.documentElement;
const themeToggle = $("#themeToggle");
const sunIcon = $("#sunIcon");
const moonIcon = $("#moonIcon");
const glowSun = document.getElementById("glowSun");
const glowMoon = document.getElementById("glowMoon");
const content = document.getElementById("content") || document.body;

// determine initial theme:
(function initTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "dark") {
    root.classList.add("dark");
    moonIcon.classList.add("icon-hidden");
    moonIcon.classList.remove("icon-visible");
    sunIcon.classList.remove("icon-hidden");
    sunIcon.classList.add("icon-visible");
  } else if (saved === "light") {
    root.classList.remove("dark");
    moonIcon.classList.remove("icon-hidden");
    moonIcon.classList.add("icon-visible");
    sunIcon.classList.add("icon-hidden");
    sunIcon.classList.remove("icon-visible");
  } else {
    // no saved preference -> auto by local time OR prefers-color-scheme
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const hour = new Date().getHours();
    const isNight = hour >= 18 || hour < 6;
    if (prefersDark || isNight) {
      root.classList.add("dark");
      moonIcon.classList.add("icon-hidden");
      moonIcon.classList.remove("icon-visible");
      sunIcon.classList.remove("icon-hidden");
      sunIcon.classList.add("icon-visible");
    } else {
      root.classList.remove("dark");
      moonIcon.classList.remove("icon-hidden");
      moonIcon.classList.add("icon-visible");
      sunIcon.classList.add("icon-hidden");
      sunIcon.classList.remove("icon-visible");
    }
  }
})();

function showGlowForMode(isDark) {
  if (isDark) {
    glowSun.classList.remove("glow-show");
    glowMoon.classList.add("glow-show");
    // moon glow longer
    setTimeout(() => glowMoon.classList.remove("glow-show"), 1500);
  } else {
    glowMoon.classList.remove("glow-show");
    glowSun.classList.add("glow-show");
    setTimeout(() => glowSun.classList.remove("glow-show"), 800);
  }
}

themeToggle.addEventListener("click", () => {
  // small content scale animation
  content.classList.add("fade-scale-enter");
  setTimeout(() => {
    const nowDark = root.classList.toggle("dark");
    // store preference
    localStorage.setItem("theme", nowDark ? "dark" : "light");

    // icons swap
    if (nowDark) {
      moonIcon.classList.add("icon-hidden");
      moonIcon.classList.remove("icon-visible");
      sunIcon.classList.remove("icon-hidden");
      sunIcon.classList.add("icon-visible");
    } else {
      sunIcon.classList.add("icon-hidden");
      sunIcon.classList.remove("icon-visible");
      moonIcon.classList.remove("icon-hidden");
      moonIcon.classList.add("icon-visible");
    }

    // glow
    showGlowForMode(nowDark);

    // logo little wobble
    const logo = document.querySelector(".logo-anim");
    if (logo) {
      logo.style.transform = "rotate(12deg) scale(1.04)";
      setTimeout(() => (logo.style.transform = ""), 520);
    }

    // remove scale anim
    setTimeout(() => content.classList.remove("fade-scale-enter"), 360);
  }, 60);
});

/***********************
 * GITHUB: fetch repos (public)
 ***********************/
async function fetchGithubRepos(username) {
  if (!username) return null;
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`
    );
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const data = await res.json();
    // filter only public repos
    const publicRepos = data.filter((r) => r.private === false);
    // map to our project format
    return publicRepos
      .map((r) => ({
        title: r.name,
        desc: r.description || "No description",
        tech: [], // unknown from API
        repo: r.html_url,
      }))
      .slice(0, 4); // limit 8 items
  } catch (err) {
    console.warn("GitHub fetch failed:", err);
    return null;
  }
}

/***********************
 * INIT RENDER & BEHAVIORS
 ***********************/
async function init() {
  renderHeaderAndMeta();
  renderAvatar();
  renderContacts();
  renderSkills();
  renderExperience();
  renderProjects();

  // wire openProjects and viewGithub buttons
  $("#openProjects").addEventListener("click", () => {
    document.querySelector("#projects").scrollIntoView({ behavior: "smooth" });
  });
  // $("#viewGithub").addEventListener("click", () => {
  //   window.open(
  //     DATA.owner.contacts.find((c) => c.type === "GitHub").href,
  //     "_blank"
  //   );
  // });
  // $("#contactBtn").addEventListener("click", () => {
  //   window.location.href =
  //     "mailto:" + DATA.owner.contacts.find((c) => c.type === "Email").value;
  // });

  // scroll reveal using IntersectionObserver
  const reveals = document.querySelectorAll(".reveal");
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) en.target.classList.add("show");
      });
    },
    { threshold: 0.08 }
  );
  reveals.forEach((r) => obs.observe(r));

  // small logo animation loop (subtle)
  setInterval(() => {
    const logo = document.querySelector(".logo-anim");
    if (!logo) return;
    logo.style.transform = "rotate(-6deg) scale(0.98)";
    setTimeout(() => (logo.style.transform = ""), 600);
  }, 8000);

  // slight initial glow based on current theme
  showGlowForMode(root.classList.contains("dark"));
}

init();

// accessibility: keyboard toggle (T)
document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "t") themeToggle.click();
});
