"use strict";

// ==========================================
// AMU’USFA TRADING TERMINAL™
// VERSION 0.4 - PROFESSIONAL JAVASCRIPT
// ==========================================

// ELEMENTS

const themeBtn =
  document.getElementById("themeBtn");

const settingsThemeBtn =
  document.getElementById(
    "settingsThemeBtn"
  );

const refreshMarketsBtn =
  document.getElementById(
    "refreshMarketsBtn"
  );

const marketStatus =
  document.getElementById(
    "marketStatus"
  );

const pages =
  document.querySelectorAll(".page");

const navButtons =
  document.querySelectorAll(".nav-btn");

/** @type {NodeListOf<HTMLElement>} */
const pageButtons =
  document.querySelectorAll("[data-page]");

// ==========================================
// PAGE NAVIGATION SYSTEM
// ==========================================

/**
 * @param {string} pageId
 */

function openPage(pageId) {

  const targetPage =
    document.getElementById(pageId);

  if (
    !targetPage ||
    !targetPage.classList.contains("page")
  ) {
    return;
  }

  pages.forEach((page) => {

    page.classList.remove("active");

  });

  navButtons.forEach((button) => {

    button.classList.remove("active");

    button.removeAttribute(
      "aria-current"
    );

  });

  targetPage.classList.add("active");

  const activeButton =
    document.querySelector(
      `.nav-btn[data-page="${pageId}"]`
    );

  if (activeButton) {

    activeButton.classList.add("active");

    activeButton.setAttribute(
      "aria-current",
      "page"
    );

  }

  localStorage.setItem(
    "terminalPage",
    pageId
  );

  window.scrollTo(0, 0);

}

// ==========================================
// PAGE BUTTON EVENTS
// ==========================================

pageButtons.forEach((button) => {

  button.addEventListener(
    "click",
    () => {

      const pageId =
        button.dataset.page;

      if (pageId) {

        openPage(pageId);

      }

    }
  );

});

// ==========================================
// THEME SYSTEM
// ==========================================

/**
 * @param {string} theme
 */

function applyTheme(theme) {

  const isDark =
    theme === "dark";

  document.body.classList.toggle(
    "dark-mode",
    isDark
  );

  if (themeBtn) {

    themeBtn.textContent =
      isDark ? "☀" : "☾";

    themeBtn.setAttribute(
      "aria-label",
      isDark
        ? "Switch to light mode"
        : "Switch to dark mode"
    );

  }

  localStorage.setItem(
    "terminalTheme",
    isDark ? "dark" : "light"
  );

}

function toggleTheme() {

  const isDark =
    document.body.classList.contains(
      "dark-mode"
    );

  applyTheme(
    isDark ? "light" : "dark"
  );

}

if (themeBtn) {

  themeBtn.addEventListener(
    "click",
    toggleTheme
  );

}

if (settingsThemeBtn) {

  settingsThemeBtn.addEventListener(
    "click",
    toggleTheme
  );

}

// ==========================================
// DEMO MARKET DATA
// ==========================================

const marketData = [

  {
    sellId: "xauSell",
    buyId: "xauBuy",
    price: 2650.00,
    spread: 0.30,
    movement: 5,
    decimals: 2
  },

  {
    sellId: "eurSell",
    buyId: "eurBuy",
    price: 1.08500,
    spread: 0.00020,
    movement: 0.0005,
    decimals: 5
  },

  {
    sellId: "gbpSell",
    buyId: "gbpBuy",
    price: 1.27000,
    spread: 0.00020,
    movement: 0.0005,
    decimals: 5
  },

  {
    sellId: "btcSell",
    buyId: "btcBuy",
    price: 95000.00,
    spread: 10,
    movement: 200,
    decimals: 2
  }

];

// ==========================================
// REFRESH DEMO MARKET PRICES
// ==========================================

function refreshMarkets() {

  marketData.forEach((market) => {

    const sellElement =
      document.getElementById(
        market.sellId
      );

    const buyElement =
      document.getElementById(
        market.buyId
      );

    // Generate simulated price movement

    const movement =
      (Math.random() * 2 - 1) *
      market.movement;

    market.price =
      Math.max(
        0.00001,
        market.price + movement
      );

    const buyPrice =
      market.price + market.spread;

    if (sellElement) {

      sellElement.textContent =
        market.price.toFixed(
          market.decimals
        );

    }

    if (buyElement) {

      buyElement.textContent =
        buyPrice.toFixed(
          market.decimals
        );

    }

  });

  // Update demo refresh time

  const currentTime =
    new Date().toLocaleTimeString();

  if (marketStatus) {

    marketStatus.textContent =
      "Demo prices refreshed at " +
      currentTime;

  }

}

// ==========================================
// ENABLE REFRESH BUTTON
// ==========================================

if (refreshMarketsBtn) {

  refreshMarketsBtn.removeAttribute(
    "disabled"
  );

  refreshMarketsBtn.addEventListener(
    "click",
    refreshMarkets
  );

}

// ==========================================
// LOAD SAVED SETTINGS
// ==========================================

const savedTheme =
  localStorage.getItem(
    "terminalTheme"
  ) || "light";

const savedPage =
  localStorage.getItem(
    "terminalPage"
  ) || "dashboard";

applyTheme(savedTheme);

openPage(savedPage);

// ==========================================
// APPLICATION STATUS
// ==========================================

console.log(
  "AMU’USFA TRADING TERMINAL™ V0.4 READY"
);