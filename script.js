// ==========================================
// DUBFLIX MEDIA DATABASE (Movies, Series, Cartoons)
// ==========================================
// ඔයාගේ ඇත්ත Video/Download MP4 links මේ videoUrl / downloads වලට දාන්න පුළුවන්.
const SAMPLE_VIDEO_1 = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";
const SAMPLE_VIDEO_2 = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4";
const SAMPLE_VIDEO_3 = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4";
const SAMPLE_VIDEO_4 = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4";

const MEDIA_DATA = [
  // MOVIES
  {
    id: "m1",
    category: "movies",
    title: "Dune: Part Two",
    year: "2024",
    duration: "2h 46m",
    rating: "8.8",
    quality: "1080p",
    language: "English · Sinhala Sub",
    genres: ["Sci-Fi", "Adventure", "Action"],
    director: "Denis Villeneuve",
    cast: "Timothée Chalamet, Zendaya, Rebecca Ferguson",
    poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80",
    description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    videoUrl: SAMPLE_VIDEO_3,
    downloads: { "480p": SAMPLE_VIDEO_3, "720p": SAMPLE_VIDEO_3, "1080p": SAMPLE_VIDEO_3 }
  },
  {
    id: "m2",
    category: "movies",
    title: "Cyber Shadow: Nexus",
    year: "2025",
    duration: "2h 12m",
    rating: "8.3",
    quality: "1080p",
    language: "English · Sinhala Sub",
    genres: ["Action", "Sci-Fi", "Thriller"],
    director: "Alex Garland",
    cast: "Keanu Reeves, Ana de Armas, Idris Elba",
    poster: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=600&q=80",
    description: "In a neon-drenched megacity, a rogue agent uncovers a global AI conspiracy that threatens human consciousness.",
    videoUrl: SAMPLE_VIDEO_2,
    downloads: { "480p": SAMPLE_VIDEO_2, "720p": SAMPLE_VIDEO_2, "1080p": SAMPLE_VIDEO_2 }
  },
  {
    id: "m3",
    category: "movies",
    title: "The Last Horizon",
    year: "2024",
    duration: "2h 28m",
    rating: "8.5",
    quality: "4K / 1080p",
    language: "English · Sinhala Sub",
    genres: ["Adventure", "Sci-Fi"],
    director: "Christopher Nolan",
    cast: "Matthew McConaughey, Jessica Chastain",
    poster: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=80",
    description: "A team of deep-space explorers travels through a newly discovered wormhole to find a habitable planet for humanity.",
    videoUrl: SAMPLE_VIDEO_1,
    downloads: { "480p": SAMPLE_VIDEO_1, "720p": SAMPLE_VIDEO_1, "1080p": SAMPLE_VIDEO_1 }
  },
  {
    id: "m4",
    category: "movies",
    title: "Crimson Vengeance",
    year: "2025",
    duration: "1h 58m",
    rating: "7.9",
    quality: "1080p",
    language: "English · Sinhala Sub",
    genres: ["Action", "Thriller"],
    director: "Chad Stahelski",
    cast: "Scott Adkins, Donnie Yen, Hiroyuki Sanada",
    poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=600&q=80",
    description: "Forced out of retirement, an elite assassin battles an international syndicate across Tokyo and London.",
    videoUrl: SAMPLE_VIDEO_4,
    downloads: { "480p": SAMPLE_VIDEO_4, "720p": SAMPLE_VIDEO_4, "1080p": SAMPLE_VIDEO_4 }
  },

  // TV SERIES
  {
    id: "s1",
    category: "series",
    title: "Dark Matter Chronicles",
    year: "2025",
    duration: "Season 1 · 8 Eps",
    rating: "8.9",
    quality: "1080p",
    language: "English · Sinhala Sub",
    genres: ["Sci-Fi", "Thriller"],
    director: "Baran bo Odar",
    cast: "Joel Edgerton, Jennifer Connelly",
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
    description: "A physicist is abducted into an alternate version of his life and must fight through parallel realities to return to his family.",
    videoUrl: SAMPLE_VIDEO_2,
    episodes: [
      { title: "Ep 1: The Box", url: SAMPLE_VIDEO_2 },
      { title: "Ep 2: Parallel", url: SAMPLE_VIDEO_3 },
      { title: "Ep 3: Quantum", url: SAMPLE_VIDEO_1 }
    ],
    downloads: { "480p": SAMPLE_VIDEO_2, "720p": SAMPLE_VIDEO_2, "1080p": SAMPLE_VIDEO_2 }
  },
  {
    id: "s2",
    category: "series",
    title: "Kingdom of Ash",
    year: "2024",
    duration: "Season 2 · 10 Eps",
    rating: "9.1",
    quality: "1080p",
    language: "English · Sinhala Sub",
    genres: ["Fantasy", "Action", "Adventure"],
    director: "Miguel Sapochnik",
    cast: "Matt Smith, Emma D'Arcy, Olivia Cooke",
    poster: "https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&w=600&q=80",
    description: "Ancient houses clash for control of the throne as dragons return to the skies of a fractured realm.",
    videoUrl: SAMPLE_VIDEO_4,
    episodes: [
      { title: "Ep 1: Fire & Blood", url: SAMPLE_VIDEO_4 },
      { title: "Ep 2: The Crown", url: SAMPLE_VIDEO_3 }
    ],
    downloads: { "480p": SAMPLE_VIDEO_4, "720p": SAMPLE_VIDEO_4, "1080p": SAMPLE_VIDEO_4 }
  },
  {
    id: "s3",
    category: "series",
    title: "Nightfall Protocol",
    year: "2025",
    duration: "Season 1 · 6 Eps",
    rating: "8.2",
    quality: "720p / 1080p",
    language: "English · Sinhala Sub",
    genres: ["Thriller", "Action"],
    director: "Sam Esmail",
    cast: "Rami Malek, Christian Slater",
    poster: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
    description: "A cybersecurity engineer discovers a covert government surveillance network and becomes its #1 target.",
    videoUrl: SAMPLE_VIDEO_3,
    episodes: [
      { title: "Ep 1: Zero Day", url: SAMPLE_VIDEO_3 },
      { title: "Ep 2: Firewall", url: SAMPLE_VIDEO_1 }
    ],
    downloads: { "480p": SAMPLE_VIDEO_3, "720p": SAMPLE_VIDEO_3, "1080p": SAMPLE_VIDEO_3 }
  },
  {
    id: "s4",
    category: "series",
    title: "Echoes of Atlantis",
    year: "2024",
    duration: "Season 1 · 8 Eps",
    rating: "8.0",
    quality: "1080p",
    language: "English · Sinhala Sub",
    genres: ["Adventure", "Fantasy"],
    director: "James Wan",
    cast: "Jason Momoa, Patrick Wilson",
    poster: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    description: "Deep-ocean archaeologists awaken a lost civilization beneath the Atlantic trench.",
    videoUrl: SAMPLE_VIDEO_1,
    episodes: [
      { title: "Ep 1: The Trench", url: SAMPLE_VIDEO_1 },
      { title: "Ep 2: Sunken City", url: SAMPLE_VIDEO_2 }
    ],
    downloads: { "480p": SAMPLE_VIDEO_1, "720p": SAMPLE_VIDEO_1, "1080p": SAMPLE_VIDEO_1 }
  },

  // CARTOONS & ANIME
  {
    id: "c1",
    category: "cartoons",
    title: "Sintel: Dragon Quest",
    year: "2024",
    duration: "1h 45m",
    rating: "8.7",
    quality: "1080p",
    language: "Sinhala Dubbed / English",
    genres: ["Animation", "Fantasy", "Adventure"],
    director: "Colin Levy",
    cast: "Halina Reijn, Thom Hoffman",
    poster: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80",
    description: "A young warrior embarks on a perilous journey across icy mountains to rescue her baby dragon companion.",
    videoUrl: SAMPLE_VIDEO_4,
    downloads: { "480p": SAMPLE_VIDEO_4, "720p": SAMPLE_VIDEO_4, "1080p": SAMPLE_VIDEO_4 }
  },
  {
    id: "c2",
    category: "cartoons",
    title: "Big Buck Bunny: Forest Heroes",
    year: "2024",
    duration: "1h 30m",
    rating: "8.4",
    quality: "1080p",
    language: "Sinhala Dubbed",
    genres: ["Animation", "Adventure"],
    director: "Sacha Goedegebure",
    cast: "Animated Cast",
    poster: "https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=600&q=80",
    description: "A gentle giant rabbit stands up to three mischievous forest bullies with clever traps and hilarious payback.",
    videoUrl: SAMPLE_VIDEO_1,
    downloads: { "480p": SAMPLE_VIDEO_1, "720p": SAMPLE_VIDEO_1, "1080p": SAMPLE_VIDEO_1 }
  },
  {
    id: "c3",
    category: "cartoons",
    title: "Mecha Spirits: Neo Tokyo",
    year: "2025",
    duration: "Season 1 · 12 Eps",
    rating: "9.0",
    quality: "1080p",
    language: "Japanese · Sinhala Sub",
    genres: ["Animation", "Action", "Sci-Fi"],
    director: "Makoto Shinkai",
    cast: "Yuki Kaji, Kana Hanazawa",
    poster: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80",
    description: "Teenage pilots synchronize with ancient spirit mechs to defend Neo Tokyo from dimensional beasts.",
    videoUrl: SAMPLE_VIDEO_2,
    episodes: [
      { title: "Ep 1: Awakening", url: SAMPLE_VIDEO_2 },
      { title: "Ep 2: First Sync", url: SAMPLE_VIDEO_3 }
    ],
    downloads: { "480p": SAMPLE_VIDEO_2, "720p": SAMPLE_VIDEO_2, "1080p": SAMPLE_VIDEO_2 }
  },
  {
    id: "c4",
    category: "cartoons",
    title: "Starlight Guardians",
    year: "2025",
    duration: "1h 52m",
    rating: "8.5",
    quality: "1080p",
    language: "Sinhala Dubbed / English",
    genres: ["Animation", "Fantasy", "Adventure"],
    director: "Hayao Miyazaki",
    cast: "Animated Cast",
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
    description: "Two siblings discover a floating sky island protected by magical guardians and ancient clockwork machines.",
    videoUrl: SAMPLE_VIDEO_3,
    downloads: { "480p": SAMPLE_VIDEO_3, "720p": SAMPLE_VIDEO_3, "1080p": SAMPLE_VIDEO_3 }
  }
];

// ==========================================
// STATE & DOM ELEMENTS
// ==========================================
let currentGenre = "All";
let currentSearch = "";
let activeMedia = null;
let countdownTimer = null;
let watchlist = JSON.parse(localStorage.getItem("dubflix_watchlist") || "[]");

const moviesGrid = document.getElementById("moviesGrid");
const seriesGrid = document.getElementById("seriesGrid");
const cartoonsGrid = document.getElementById("cartoonsGrid");
const watchlistGrid = document.getElementById("watchlistGrid");
const watchlistSection = document.getElementById("watchlistSection");
const watchCount = document.getElementById("watchCount");

const searchPanel = document.getElementById("searchPanel");
const searchToggle = document.getElementById("searchToggle");
const searchInput = document.getElementById("searchInput");
const searchClose = document.getElementById("searchClose");

// Modal Elements
const movieModal = document.getElementById("movieModal");
const modalClose = document.getElementById("modalClose");
const videoPlayer = document.getElementById("videoPlayer");
const videoSource = document.getElementById("videoSource");
const modalPoster = document.getElementById("modalPoster");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalRating = document.getElementById("modalRating");
const modalYear = document.getElementById("modalYear");
const modalDuration = document.getElementById("modalDuration");
const modalLang = document.getElementById("modalLang");
const modalGenres = document.getElementById("modalGenres");
const modalDesc = document.getElementById("modalDesc");
const modalDirector = document.getElementById("modalDirector");
const modalCast = document.getElementById("modalCast");
const modalWatchlistBtn = document.getElementById("modalWatchlistBtn");
const episodeBox = document.getElementById("episodeBox");
const episodeList = document.getElementById("episodeList");

// Download Countdown Elements
const qualityButtons = document.getElementById("qualityButtons");
const countdownArea = document.getElementById("countdownArea");
const countdownNum = document.getElementById("countdownNum");
const ringProgress = document.getElementById("ringProgress");
const preparingLabel = document.getElementById("preparingLabel");
const finalDownloadArea = document.getElementById("finalDownloadArea");
const finalDownloadBtn = document.getElementById("finalDownloadBtn");
const readyQualityText = document.getElementById("readyQualityText");
const resetDlBtn = document.getElementById("resetDlBtn");

// ==========================================
// RENDER CARDS
// ==========================================
function createCardHTML(item) {
  return `
    <article class="movie-card" data-id="${item.id}">
      <div class="card-thumb">
        <img src="${item.poster}" alt="${item.title}" loading="lazy" />
        <div class="card-badges">
          <span class="badge-hd">${item.quality}</span>
          <span class="badge-rate">★ ${item.rating}</span>
        </div>
        <div class="card-overlay">
          <div class="play-circle">▶</div>
        </div>
      </div>
      <div class="card-info">
        <h3 class="card-title">${item.title}</h3>
        <div class="card-meta">
          <span>${item.year} · ${item.genres[0]}</span>
          <span>${item.duration}</span>
        </div>
      </div>
    </article>
  `;
}

function renderCatalog() {
  const q = currentSearch.trim().toLowerCase();

  const filtered = MEDIA_DATA.filter(item => {
    const matchesGenre = currentGenre === "All" || item.genres.includes(currentGenre);
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.genres.join(" ").toLowerCase().includes(q) ||
      item.cast.toLowerCase().includes(q);
    return matchesGenre && matchesSearch;
  });

  const renderSection = (container, category) => {
    const list = filtered.filter(i => i.category === category);
    container.innerHTML = list.length
      ? list.map(createCardHTML).join("")
      : `<p style="color:#777;font-size:13px;grid-column:1/-1;">No titles matched your filter in this section.</p>`;
  };

  renderSection(moviesGrid, "movies");
  renderSection(seriesGrid, "series");
  renderSection(cartoonsGrid, "cartoons");
  renderWatchlist();
}

function renderWatchlist() {
  watchCount.textContent = watchlist.length;
  const savedItems = MEDIA_DATA.filter(item => watchlist.includes(item.id));
  if (savedItems.length > 0) {
    watchlistSection.hidden = false;
    watchlistGrid.innerHTML = savedItems.map(createCardHTML).join("");
  } else {
    watchlistSection.hidden = true;
    watchlistGrid.innerHTML = "";
  }
}

// ==========================================
// OPEN MODAL (PLAYER + DETAILS + DOWNLOAD)
// ==========================================
function openMediaModal(mediaId, autoPlay = false) {
  const item = MEDIA_DATA.find(m => m.id === mediaId);
  if (!item) return;

  activeMedia = item;
  resetDownloadUI();

  // Populate details
  modalPoster.src = item.poster;
  modalTitle.textContent = item.title;
  modalCategory.textContent = item.category.toUpperCase();
  modalRating.textContent = `★ ${item.rating}`;
  modalYear.textContent = item.year;
  modalDuration.textContent = item.duration;
  modalLang.textContent = item.language;
  modalGenres.textContent = item.genres.join(" · ");
  modalDesc.textContent = item.description;
  modalDirector.textContent = item.director;
  modalCast.textContent = item.cast;

  // Watchlist button state
  updateModalWatchlistBtn();

  // Video Player setup
  videoPlayer.poster = item.poster;
  videoSource.src = item.videoUrl;
  videoPlayer.load();
  if (autoPlay) {
    videoPlayer.play().catch(() => {});
  }

  // Episodes setup (for TV Series & Cartoons)
  if (item.episodes && item.episodes.length > 0) {
    episodeBox.hidden = false;
    episodeList.innerHTML = item.episodes
      .map(
        (ep, idx) =>
          `<button class="ep-btn ${idx === 0 ? "active" : ""}" data-url="${ep.url}">${ep.title}</button>`
      )
      .join("");
  } else {
    episodeBox.hidden = true;
    episodeList.innerHTML = "";
  }

  movieModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeMediaModal() {
  movieModal.hidden = true;
  document.body.style.overflow = "";
  videoPlayer.pause();
  videoSource.src = "";
  clearInterval(countdownTimer);
}

// ==========================================
// 5-SECOND COUNTDOWN & DIRECT DOWNLOAD LOGIC
// ==========================================
const RING_CIRCUMFERENCE = 2 * Math.PI * 26; // ~163.36

function resetDownloadUI() {
  clearInterval(countdownTimer);
  qualityButtons.hidden = false;
  countdownArea.hidden = true;
  finalDownloadArea.hidden = true;
  ringProgress.style.strokeDashoffset = "0";
  countdownNum.textContent = "5";
}

function startFiveSecondCountdown(quality, size) {
  if (!activeMedia) return;

  clearInterval(countdownTimer);
  qualityButtons.hidden = true;
  finalDownloadArea.hidden = true;
  countdownArea.hidden = false;

  preparingLabel.textContent = `Preparing ${quality} (${size}) Download Link...`;

  let secondsLeft = 5;
  countdownNum.textContent = secondsLeft;
  ringProgress.style.transition = "none";
  ringProgress.style.strokeDashoffset = "0";

  // Trigger smooth circle stroke animation
  requestAnimationFrame(() => {
    ringProgress.style.transition = "stroke-dashoffset 1s linear";
    ringProgress.style.strokeDashoffset = (RING_CIRCUMFERENCE / 5).toFixed(2);
  });

  countdownTimer = setInterval(() => {
    secondsLeft -= 1;
    if (secondsLeft > 0) {
      countdownNum.textContent = secondsLeft;
      const elapsed = 5 - secondsLeft + 1;
      ringProgress.style.strokeDashoffset = ((RING_CIRCUMFERENCE / 5) * elapsed).toFixed(2);
    } else {
      clearInterval(countdownTimer);
      countdownArea.hidden = true;
      showReadyDownloadButton(quality);
    }
  }, 1000);
}

function showReadyDownloadButton(quality) {
  const downloadUrl =
    (activeMedia.downloads && activeMedia.downloads[quality]) || activeMedia.videoUrl;
  const safeFileName = `${activeMedia.title.replace(/[^a-z0-9]/gi, "_")}_${quality}_DUBFLIX.mp4`;

  readyQualityText.textContent = quality;
  finalDownloadBtn.href = downloadUrl;
  finalDownloadBtn.setAttribute("download", safeFileName);
  finalDownloadBtn.dataset.filename = safeFileName;
  finalDownloadBtn.dataset.url = downloadUrl;

  finalDownloadArea.hidden = false;
}

// Force direct file download when user clicks the final download button
finalDownloadBtn.addEventListener("click", async (e) => {
  e.preventDefault();
  const url = finalDownloadBtn.dataset.url;
  const filename = finalDownloadBtn.dataset.filename || "DUBFLIX_Movie.mp4";

  showToast(`Starting download: ${filename}...`);

  try {
    // Blob fetch ensures browser downloads the file directly instead of opening a new tab
    const response = await fetch(url);
    if (!response.ok) throw new Error("Network response failed");
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
  } catch (err) {
    // Fallback direct link trigger for cross-origin hosts
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
});

// ==========================================
// WATCHLIST & TOAST HELPERS
// ==========================================
function updateModalWatchlistBtn() {
  if (!activeMedia) return;
  const exists = watchlist.includes(activeMedia.id);
  modalWatchlistBtn.textContent = exists ? "✓ Saved in Watchlist" : "+ Add to Watchlist";
  modalWatchlistBtn.style.borderColor = exists ? "#c51238" : "#37343d";
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

// ==========================================
// EVENT LISTENERS
// ==========================================
// Card Click -> Open Modal
document.addEventListener("click", (e) => {
  const card = e.target.closest(".movie-card");
  if (card) {
    openMediaModal(card.dataset.id, true);
  }
});

// Hero Buttons -> Open Featured Dune Part Two
document.getElementById("heroPlayBtn").addEventListener("click", () => openMediaModal("m1", true));
document.getElementById("heroInfoBtn").addEventListener("click", () => openMediaModal("m1", false));

// Quality Buttons -> Start 5s Countdown
qualityButtons.addEventListener("click", (e) => {
  const btn = e.target.closest(".dl-trigger-btn");
  if (btn) {
    startFiveSecondCountdown(btn.dataset.quality, btn.dataset.size);
  }
});

resetDlBtn.addEventListener("click", resetDownloadUI);

// Episode Switcher
episodeList.addEventListener("click", (e) => {
  const btn = e.target.closest(".ep-btn");
  if (!btn) return;
  episodeList.querySelectorAll(".ep-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  videoSource.src = btn.dataset.url;
  videoPlayer.load();
  videoPlayer.play().catch(() => {});
  showToast(`Playing ${btn.textContent}`);
});

// Watchlist Toggle
modalWatchlistBtn.addEventListener("click", () => {
  if (!activeMedia) return;
  if (watchlist.includes(activeMedia.id)) {
    watchlist = watchlist.filter(id => id !== activeMedia.id);
    showToast("Removed from Watchlist");
  } else {
    watchlist.push(activeMedia.id);
    showToast("Added to Watchlist");
  }
  localStorage.setItem("dubflix_watchlist", JSON.stringify(watchlist));
  updateModalWatchlistBtn();
  renderWatchlist();
});

document.getElementById("clearWatchlist").addEventListener("click", () => {
  watchlist = [];
  localStorage.setItem("dubflix_watchlist", "[]");
  renderWatchlist();
  showToast("Watchlist cleared");
});

// Modal Close
modalClose.addEventListener("click", closeMediaModal);
movieModal.addEventListener("click", (e) => {
  if (e.target === movieModal) closeMediaModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !movieModal.hidden) closeMediaModal();
});

// Search Panel
searchToggle.addEventListener("click", () => {
  searchPanel.hidden = !searchPanel.hidden;
  if (!searchPanel.hidden) searchInput.focus();
});
searchClose.addEventListener("click", () => {
  searchPanel.hidden = true;
  searchInput.value = "";
  currentSearch = "";
  renderCatalog();
});
searchInput.addEventListener("input", (e) => {
  currentSearch = e.target.value;
  renderCatalog();
});

// Genre Pills
document.getElementById("genrePills").addEventListener("click", (e) => {
  const pill = e.target.closest(".pill");
  if (!pill) return;
  document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
  pill.classList.add("active");
  currentGenre = pill.dataset.genre;
  renderCatalog();
});

// Nav Active State
const navLinks = [...document.querySelectorAll("[data-nav]")];
navLinks.forEach(link =>
  link.addEventListener("click", () => {
    navLinks.forEach(item => item.classList.remove("active"));
    link.classList.add("active");
    if (link.dataset.nav === "watchlist" && watchlist.length === 0) {
      showToast("Your Watchlist is empty. Open any movie to add it!");
    }
  })
);

// Initial Render
renderCatalog();
