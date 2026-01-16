/// <reference path="../shared/types.js" />
// @ts-check

import { api } from "../shared/api.js";
import { Assignment, Course } from "./accordion.js";
import { Submission } from "./submissions.js";

/**
 * @param {string} title
 * @param {string} formId
 * @param {JQuery<HTMLElement>} content
 * @param {(this: HTMLFormElement, event: JQuery.SubmitEvent<HTMLFormElement>) => void} onSubmit
 */
export function Modal(title, formId, content, onSubmit) {
  const modalId = `${formId}-modal`;
  const labelId = `${modalId}-label`;

  const modal = $(/* html */ `
    <div
      class="modal fade"
      id="${modalId}"
      tabindex="-1"
      aria-labelledby="${labelId}"
      aria-hidden="true"
    >
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h1 class="modal-title fs-5" id="${labelId}">${title}</h1>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <form id="${formId}" class="needs-validation" novalidate>
            <div class="modal-body"></div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button type="submit" class="btn btn-primary">Save Course</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `);

  modal.find(".modal-body").append(content);
  modal.find("form").on("submit", onSubmit);

  return modal;
}

export function CourseModal() {
  const content = $(/* html */ `
    <div class="input-group">
      <span class="input-group-text" id="basic-addon1">Title</span>
      <input
        name="title"
        type="text"
        class="form-control"
        placeholder="Web Development"
        aria-label="Course Title"
        required
      />
      <div class="invalid-feedback">Title is required.</div>
    </div> 
  `);

  return Modal(
    "Create New Course",
    "create-course-form",
    content,
    async function (event) {
      event.preventDefault();

      const $form = $(this);

      if (!this.checkValidity()) {
        $form.addClass("was-validated");
        return;
      }

      const formData = new FormData(this);
      const title = String(formData.get("title"));

      const result = await api.courses.create(title);
      if (result.success) {
        result.data.assignments = [];
        const course = Course(result.data, false);
        $("#coursesAccordion").append(course);
      }

      const modal = document.getElementById("create-course-form-modal");
      if (modal) {
        window.bootstrap.Modal.getOrCreateInstance(modal)?.hide();
      }
    },
  );
}

export function AssignmentModal() {
  const content = $(/* html */ `
    <div class="input-group">
      <span class="input-group-text" id="basic-addon1">Title</span>
      <input
        name="title"
        type="text"
        class="form-control"
        placeholder="Mid-Semester"
        aria-label="Assignment Title"
        required
      />
      <div class="invalid-feedback">Title is required.</div>
    </div>
    <div class="input-group mt-3">
      <span class="input-group-text" id="basic-addon2">Due Date</span>
      <input
        name="due-date"
        type="datetime-local"
        class="form-control"
        id="due-date"
      />
    </div>
  `);

  return Modal(
    "Create New Assignment",
    "create-assignment-form",
    content,
    async function (event) {
      event.preventDefault();

      const $form = $(this);

      if (!this.checkValidity()) {
        $form.addClass("was-validated");
        return;
      }

      // Exctract form data
      const formData = new FormData(this);
      const title = String(formData.get("title"));
      const dueDate = String(formData.get("due-date") || "");

      // Convert due date to ISO string
      const dueDateISO = new Date(dueDate).toISOString().split(".")[0] + "Z";

      // Extract data-course-id attribute from button that opened the modal
      const $button = $("[data-bs-target='#create-assignment-form-modal']");
      const courseId = $button.data("course-id");

      // Create assignment request
      const result = await api.assignments.create(courseId, title, dueDateISO);
      if (result.success) {
        // Append new assignment to the course entry in accordion
        const assignment = Assignment(result.data, "courseTitle");
        $button.parent().append(assignment);
      }

      const modal = document.getElementById("create-assignment-form-modal");
      if (modal) {
        window.bootstrap.Modal.getOrCreateInstance(modal)?.hide();
      }
    },
  );
}

export function SubmissionModal() {
  const content = $(/* html */ `
    <div class="input-group">
      <input class="form-control" type="file" name="file" id="file" />
    </div>
  `);

  return Modal(
    "Create New Submission",
    "create-submission-form",
    content,
    async function (event) {
      event.preventDefault();

      const $form = $(this);

      if (!this.checkValidity()) {
        $form.addClass("was-validated");
        return;
      }

      // Exctract form data
      const formData = new FormData(this);

      // Extract data-assignment-id attribute from button that opened the modal
      const $button = $("[data-bs-target='#create-submission-form-modal']");
      const assignmentId = $button.data("assignment-id");

      // Create assignment request
      const result = await api.submissions.create(assignmentId);
      if (result.success) {
        // Append new submission to the course entry in accordion
        const submission = Submission(result.data);
        $("#submissions-container ul").append(submission);
        const uploadResult = await api.submissions.uploadFile(
          result.data.id,
          formData,
        );

        // Replace submission with updated one
        if (uploadResult.success) {
          const updatedSubmission = Submission(uploadResult.data);
          $(`#submission-${result.data.id}`).replaceWith(updatedSubmission);
        }
      }

      const modal = document.getElementById("create-submission-form-modal");
      if (modal) {
        window.bootstrap.Modal.getOrCreateInstance(modal)?.hide();
      }
    },
  );
}
