const cafeData = {
  name: "Little Bean Cafe",
  tagline: "Small-batch pours and warm mornings by Mia & Leo.",
  heroImage: "./assets/cafe-hero.jpg",
  navItems: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Menu", href: "#menu" },
    { label: "Our Story", href: "#story" },
    { label: "Visit", href: "#visit" },
  ],
  about: {
    heading: "About Little Bean Cafe",
    subtitle: "A neighborhood corner built on slow mornings and honest ingredients.",
    paragraphs: [
      "Mia and Leo opened Little Bean Cafe to give neighbors a calm spot for freshly pulled espresso, comforting drinks, and oven-warm snacks.",
      "Every cup and pastry is prepared in small batches so regulars always know what to expect when they walk through the door.",
    ],
  },
  menuItems: [
    {
      name: "House Latte",
      priceUSD: 4.75,
      category: "Drink",
      description: "Double espresso folded into steamed milk with a light microfoam cap.",
      image: "./assets/house-latte.jpg",
    },
    {
      name: "Caramel Cortado",
      priceUSD: 4.5,
      category: "Drink",
      description: "Equal parts bold espresso and warm milk finished with roasted caramel.",
      image: "./assets/caramel-cortado.jpg",
    },
    {
      name: "Cold Brew Reserve",
      priceUSD: 5.0,
      category: "Drink",
      description: "Slow-steeped 18-hour cold brew with notes of cocoa and toasted walnut.",
      image: "./assets/cold-brew.jpg",
    },
    {
      name: "Butter Croissant",
      priceUSD: 4.25,
      category: "Snack",
      description: "Flaky laminated pastry baked golden each morning.",
      image: "./assets/butter-croissant.jpg",
    },
    {
      name: "Cinnamon Morning Bun",
      priceUSD: 4.95,
      category: "Snack",
      description: "Swirled brioche dough dusted with cinnamon sugar and vanilla glaze.",
      image: "./assets/cinnamon-bun.jpg",
    },
    {
      name: "Banana Walnut Loaf",
      priceUSD: 3.95,
      category: "Snack",
      description: "Moist ripe-banana slice studded with crunchy roasted walnuts.",
      image: "./assets/banana-loaf.jpg",
    },
  ],
  hours: "Daily · 7:00 AM – 6:00 PM",
};

function formatUSD(amount)
{
  return `USD $${amount.toFixed(2)}`;
}

function createMenuCards(items)
{
  return items
    .map(
      (item) => `
        <article class="menu-card">
          <img src="${item.image}" alt="${item.name} (${item.category})" />
          <div class="menu-card-body">
            <div class="menu-card-top">
              <h3 class="menu-card-title">${item.name}</h3>
              <span class="menu-price">${formatUSD(item.priceUSD)}</span>
            </div>
            <p class="menu-card-desc">${item.description}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function createCafeFrame(data)
{
  const root = document.getElementById("app");

  const header = document.createElement("header");
  header.innerHTML = `
    <nav class="navbar" aria-label="Primary">
      <a class="brand" href="#home">${data.name}</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-label="Toggle menu">
        Menu
      </button>
      <ul class="nav-links">
        ${data.navItems
      .map((item) => `<li><a href="${item.href}">${item.label}</a></li>`)
      .join("")}
      </ul>
    </nav>
  `;

  const main = document.createElement("main");
  main.innerHTML = `
    <section id="home" class="hero">
      <img src="${data.heroImage}" alt="Interior of ${data.name}" />
      <div class="hero-content">
        <h1>Welcome to ${data.name}</h1>
        <p>${data.tagline}</p>
        <a class="cta-btn" href="#menu">Explore Menu</a>
      </div>
    </section>

    <section id="about" class="section" aria-labelledby="about-heading">
      <div class="section-header">
        <h2 id="about-heading">${data.about.heading}</h2>
        <p>${data.about.subtitle}</p>
      </div>
      <div class="about-box">
        ${data.about.paragraphs.map((text) => `<p>${text}</p>`).join("")}
      </div>
    </section>

    <section id="menu" class="section" aria-labelledby="menu-heading">
      <div class="section-header">
        <h2 id="menu-heading">Drinks &amp; Snacks</h2>
        <p>Six daily favorites, all priced in USD $.</p>
      </div>
      <div class="menu-grid">
        ${createMenuCards(data.menuItems)}
      </div>
    </section>
  `;

  const footer = document.createElement("footer");
  footer.id = "visit";
  footer.className = "footer";
  const year = new Date().getFullYear();
  footer.innerHTML = `
    <span>${data.name} · ${data.hours}</span>
    <span>© ${year} ${data.name}</span>
  `;

  root.replaceChildren(header, main, footer);

  const toggleBtn = header.querySelector(".menu-toggle");
  const navLinks = header.querySelector(".nav-links");
  toggleBtn.addEventListener("click", () =>
  {
    const isOpen = navLinks.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

createCafeFrame(cafeData);