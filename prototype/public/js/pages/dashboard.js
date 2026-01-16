/// <reference path="../shared/types.js" />
// @ts-check

import { api } from "../shared/api.js";
import { Courses } from "../components/accordion.js";
import { Navbar } from "../components/navbar.js";
import {
  CourseModal,
  AssignmentModal,
  SubmissionModal,
} from "../components/modal.js";

function DashboardPage() {
  const $page = $(/* html */ `
   <div
      id="root"
      class="vh-100 d-flex flex-column"
    >
      <main class="container-fluid flex-grow-1">
        <div class="row h-100">
          <div
            id="left-container"
            class="col-12 col-md-4 h-100 bg-light-subtle pt-3"
          >
            <div
              class="d-flex justify-content-between align-items-center mb-3 px-1"
            >
              <h5 class="mb-0">Courses</h5>
              <button
                type="button"
                class="btn btn-primary when-professor"
                data-bs-toggle="modal"
                data-bs-target="#create-course-form-modal"
              >
                +
              </button>
            </div>
            <div id="courses-container"></div>
          </div>
          <div id="right-container" class="col-12 col-md-8 pt-4">
            <div id="course-details-container"></div>
            <div id="submissions-container"></div>
          </div>
        </div>
      </main>
    </div>
  `);

  $page
    .prepend(Navbar())
    .append(CourseModal(), AssignmentModal(), SubmissionModal());

  return $page;
}

$(async function () {
  const $page = DashboardPage();
  $("#root").replaceWith($page);

  // Check Authentication
  const auth = await api.auth.check();
  if (!auth.success || !auth.data) {
    // Redirect to home page if not authenticated
    window.location.href = "/prototype/index.html";
  } else {
    // See styles.css authentication section
    $page.addClass(`auth auth-${auth.data.role}`);
  }

  // Get courses from the api
  const courses = await api.courses.getWithAssignments();
  // Render Courses Accordion
  const coursesEl = Courses(courses.data);
  $page.find("#courses-container").replaceWith(coursesEl);
});

// const $app = document.getElementById("app");
// app.replaceWith(page);
// $(async function () {
//   // Check Authentication
//   const auth = await api.auth.checkAuth();
//   if (!auth.success || !auth.data) {
//     // Redirect to home page if not authenticated
//     window.location.href = "/prototype/index.html";
//   } else {
//     // Add auth classes to body
//     $("body").addClass(`auth auth-${auth.data.role}`);
//   }

//   // Render Navbar
//   const navbarEl = Navbar();
//   $("#navbar-container").replaceWith(navbarEl);

//   // Get courses from the api
//   const res = await api.courses.getAll();

//   // Render Courses Accordion
//   const coursesEl = Courses(res.data);
//   $("#accordion-container").replaceWith(coursesEl);

//   // Add Modals to the bottom of the body
//   const courseModalEl = CourseModal();
//   const assignmentModalEl = AssignmentModal();
//   $("#modals-container").replaceWith(courseModalEl + assignmentModalEl);

//   // Initialize Event Listeners
//   // initModalListeners();
// });
