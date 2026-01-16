/// <reference path="../shared/types.js" />
// @ts-check

import { api } from "../shared/api.js";
import { Submissions } from "./submissions.js";
import { CourseDetails } from "./coursedetails.js";
import { formatDate } from "../shared/date.js";

/**
 * @param {Course[]} courses
 */
export function Courses(courses) {
  const $accordion = $(/* html */ `
    <div
      class="accordion"
      id="coursesAccordion"
    ></div>
  `);

  courses.length &&
    $accordion.append(
      ...courses.map((course, index) => Course(course, index === 0)),
    );
  return $accordion;
}
/**
 * @param {Course} param0
 * @param {boolean} isExpanded
 */
export function Course({ id, title, assignments }, isExpanded) {
  const $course = $(/* html */ `
    <div class="accordion-item">
      <h2 class="accordion-header">
        <button
          class="accordion-button ${isExpanded ? "" : "collapsed"}"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#${id}"
          aria-expanded="${isExpanded}"
          aria-controls="${id}"
        >
          ${title}
        </button>
      </h2>
      <div
        id="${id}"
        class="accordion-collapse collapse ${isExpanded ? "show" : ""}"
        data-bs-parent="#coursesAccordion"
      >
        <div
          class="assignment-container accordion-body list-group p-0 rounded-0"
        >
          <button
            type="button"
            class="btn btn-primary rounded-0 when-professor"
            data-bs-toggle="modal"
            data-bs-target="#create-assignment-form-modal"
            data-course-id="${id}"
          >
            +
          </button>
        </div>
      </div>
    </div>
  `);

  assignments.length &&
    $course
      .find(".assignment-container")
      .append(
        ...assignments.map((assignment) => Assignment(assignment, title)),
      );

  return $course;
}

/**
 * @param {Assignment} param0
 * @param {string} courseTitle
 */
export function Assignment({ id, title, dueDate }, courseTitle) {
  const formatted = formatDate(dueDate);

  const $assignment = $(/* html */ `
    <button
      class="assignment-btn list-group-item list-group-item-action"
      type="button"
    >
      <h5 class="mb-1">${title}</h5>
      <small>Due: ${formatted}</small>
    </button>
  `);

  $assignment.on("click", async function () {
    const $btn = $(this);

    // Remove active style from all buttons
    $(".assignment-btn").removeClass("active").removeAttr("aria-current");

    // Add active style to the clicked button
    $btn.addClass("active").attr("aria-current", "true");

    // Render course details
    const $courseDetails = CourseDetails(courseTitle, title, formatted);
    $("#course-details-container").replaceWith($courseDetails);

    // Get submissions for that assignment from the api
    const result = await api.submissions.get(id);

    // Render submission list
    const $submissions = Submissions(result.data, id);
    $("#submissions-container").replaceWith($submissions);

    // @ts-ignore
    if ($(window).width() < 768) {
      $("#left-container").hide();
    }
  });

  return $assignment;
}
