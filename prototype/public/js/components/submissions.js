/// <reference path="../shared/types.js" />
// @ts-check

import { api } from "../shared/api.js";
import { formatDate } from "../shared/date.js";
/**
 * @param {Submission[]} submissions
 * @param {number} assignmentId
 */
export function Submissions(submissions, assignmentId) {
  const $submissions = $(/* html */ `
    <div id="submissions-container">
      <div class="d-flex justify-content-between align-items-center">
        <h5 class="mb-3 mt-4">Submissions</h5>
        <button
          type="button"
          class="btn btn-primary when-student"
          data-bs-toggle="modal"
          data-bs-target="#create-submission-form-modal"
          data-assignment-id="${assignmentId}"
        >
          +
        </button>
      </div>
      <ul class="list-group submissions-grid px-0"></ul>
    </div>
  `);

  $submissions
    .find("ul")
    .append(...submissions.map((submission) => Submission(submission)));

  return $submissions;
}

/**
 * @param {Submission} param0
 */
export function Submission({ id, filePath, grade, submittedAt, studentName }) {
  const $submission = $(/* html */ `
    <li
      id="submission-${id}"
      class="list-group-item"
    >
      <div class="fw-bold p-0">${studentName}</div>
      <div class="text-center">
        <span class="text-nowrap">${formatDate(submittedAt)}</span>
      </div>
    </li>
    
  `);

  $submission
    .append(SubmissionDownload(filePath))
    .append(SubmissionGrade(id, grade));

  return $submission;
}

/**
 * @param { string } filePath
 */
function SubmissionDownload(filePath) {
  const $download = $(/* html */ `
  
   <div
      class="d-flex justify-content-center"
    >
      <button
        type="button"
        class="${filePath
          ? "btn-outline-primary"
          : "btn-outline-secondary"} submission-download-btn btn flex-shrink"
        ${!filePath ? "disabled" : ""}
      >
        Download
      </button>
    </div>
  `);
  $download.last().on("click", function () {
    window.location.href = `/prototype/${filePath}`;
  });
  return $download;
}

/**
 * @param {number} submissionId
 * @param {number} grade
 */
function SubmissionGrade(submissionId, grade) {
  const $grade = $(/* html */ `
   <div
      class="input-group flex-nowrap justify-content-center"
      style="width: fit-content;"
    >
      <input
        id="${submissionId}-grade-input"
        type="number"
        class="form-control text-center flex-grow-0"
        placeholder="0"
        min="0"
        max="100"
        aria-label="Recipient’s username with two button addons"
        style="width: 3.7em;"
        value="${grade ?? ""}"
      />
      <span class="input-group-text">%</span>
    </div>
  `);

  if ($("#root").hasClass("auth-professor")) {
    $grade.append(SubmissionGradeUpdate(submissionId));
  }

  return $grade;
}

/**
 * @param {number} submissionId
 */
function SubmissionGradeUpdate(submissionId) {
  const $saveBtn = $(/* html */ `
     <button
      class="submission-save-btn btn btn-primary"
      type="button"
      style="width: 3.7em;"
    >
      Save
    </button>
  `);

  $saveBtn.last().on("click", async function () {
    // Extract grade from input field
    const grade = Number($saveBtn.prevAll("input").val());
    // Post grade of that submission to the api
    await api.submissions.updateGrade(submissionId, grade);
  });

  return $saveBtn;
}
