/// <reference path="../shared/types.js" />
// @ts-check

import { api } from "../shared/api.js";
import { createAuthHandler } from "../shared/form.js";

function Register() {
  const $page = $(/* html */ `
    <div
      id="root"
      class="d-flex align-items-center vh-100"
    >
      <main class="w-100 m-auto form-width">
        <form id="register-form" class="needs-validation" novalidate>
          <h3 class="font mb-3 fw-normal text-center">
            Fill the form to register
          </h3>

          <div class="mb-3">
            <label for="username" class="form-label">Username</label>
            <input
              type="text"
              class="form-control"
              id="username"
              name="username"
              minlength="8"
              required
            />
            <div class="invalid-feedback">
              Username must be at least 8 characters long.
            </div>
          </div>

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

          <div class="mb-3">
            <label for="role" class="form-label">Role</label>
            <select
              class="form-select form-select-lg mb-3"
              id="role"
              name="role"
              required
            >
              <option value="student">Student</option>
              <option value="professor">Professor</option>
            </select>
            <div class="invalid-feedback">
              Role must be either 'student' or 'professor'.
            </div>
          </div>

          <div class="mb-3">
            <label for="registrationCode" class="form-label"
              >Registration Code</label
            >
            <input
              type="text"
              class="form-control"
              id="registrationCode"
              name="registrationCode"
              required
            />
            <div class="invalid-feedback">Registration code is required.</div>
          </div>

          <div class="alert alert-danger d-none" role="alert"></div>

          <button type="submit" class="btn btn-primary d-block mx-auto px-5">
            Register
          </button>
        </form>
      </main>
    </div>
  `);

  $page.find("form").on("submit", createAuthHandler(api.auth.register));

  return $page;
}

$(async function () {
  const $page = Register();
  $("#root").replaceWith($page);
});
