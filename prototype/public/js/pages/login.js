/// <reference path="../shared/types.js" />
// @ts-check

import { api } from "../shared/api.js";
import { createAuthHandler } from "../shared/form.js";

function Login() {
  const $page = $(/* html */ `
    <div
      id="root"
      class="d-flex align-items-center vh-100"
    >
      <main class="w-100 m-auto form-width">
        <form id="login-form" class="needs-validation" novalidate>
          <h3 class="font mb-3 fw-normal text-center">
            Fill the form to login
          </h3>

          <div class="mb-3">
            <label for="email" class="form-label">Email address</label>
            <input
              type="email"
              class="form-control"
              id="email"
              name="email"
              required
            />
            <div class="invalid-feedback">
              Email must be in valid email format.
            </div>
          </div>

          <div class="mb-3">
            <label for="password" class="form-label">Password</label>
            <input
              type="password"
              class="form-control"
              id="password"
              name="password"
              minlength="8"
              required
            />
            <div class="invalid-feedback">
              Password must be at least 8 characters long.
            </div>
          </div>

          <div class="alert alert-danger d-none" role="alert"></div>
          <button type="submit" class="btn btn-primary d-block mx-auto px-5">
            Login
          </button>
        </form>
        <p class="text-center mt-2">
          Don't have an account?
          <a href="/prototype/register.html">Register here</a>.
        </p>
      </main>
    </div>
  `);

  $page.find("form").on("submit", createAuthHandler(api.auth.login));

  return $page;
}

$(async function () {
  const $page = Login();
  $("#root").replaceWith($page);
});
