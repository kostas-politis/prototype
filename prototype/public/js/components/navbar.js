/// <reference path="../shared/types.js" />
// @ts-check

import { api } from "../shared/api.js";

export function Navbar() {
  const $navbar = $(/* html */ `
    <nav
      class="navbar navbar-expand-lg bg-body-secondary py-2 shadow-sm"
    >
      <div class="container-fluid">
        <a class="navbar-brand d-inline-block" href="/prototype/index.html">
          <img src="public/image/uel-logo.svg" alt="UEL Logo" height="50" />
        </a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div
          class="collapse navbar-collapse mb-2 mb-lg-0"
          id="navbarSupportedContent"
        >
          <ul class="navbar-nav me-auto ">
            <li class="nav-item">
              <a
                class="nav-link"
                aria-current="page"
                href="/prototype/index.html"
                >Home</a
              >
            </li>
            <li class="nav-item">
              <a
                class="nav-link"
                aria-current="page"
                href="/prototype/dashboard.html"
                >Dashboard</a
              >
            </li>
          </ul>
          <ul class="navbar-nav">
            <li class="nav-item when-guest">
              <a class="nav-link" href="/prototype/login.html"
                >Login / Register</a
              >
            </li>
            <li class="nav-item when-auth logout-container"></li>
          </ul>
        </div>
      </div>
    </nav>
  `);

  $navbar.find(".logout-container").append(LogoutBtn());

  return $navbar;
}

function LogoutBtn() {
  const $btn = $(/* html */ `
    <button
      id="logout-button"
      class="nav-link"
      type="button"
    >
      Logout
    </button>
  `);

  $btn.on("click", async function () {
    const result = await api.auth.logout();

    if (!result.success) {
      return;
    }

    window.location.href = "/prototype/index.html";
  });

  return $btn;
}
