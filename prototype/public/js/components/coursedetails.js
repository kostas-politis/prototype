/// <reference path="../shared/types.js" />
// @ts-check

/**
 * @param {string} courseTitle
 * @param {string} assignmentTitle
 * @param {string} dueDate
 */
export function CourseDetails(courseTitle, assignmentTitle, dueDate) {
  const $courseDetails = $(/* html */ `
    <div
      id="course-details-container"
      class="d-flex justify-content-between align-items-start"
    >
      <div>
        <h3>${courseTitle}</h3>
        <p class="text-muted m-0">Course: ${assignmentTitle}</p>
        <p class="text-muted m-0">Due: ${dueDate}</p>
      </div>
      <button type="button" class="btn btn-outline-secondary d-md-none">
        x
      </button>
    </div>
  `);

  $courseDetails.find("button").on("click", async function () {
    $("#left-container").show();
  });

  return $courseDetails;
}
