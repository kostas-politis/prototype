/// <reference path="./types.js" />
// @ts-check

export const api = {
  auth: {
    /**
     * @param {Record<string, string>} data
     * @returns {Promise<Result<ValidationErrors|undefined>>}
     */
    register: (data) => request("/auth/register", "POST", data),
    /**
     * @param {Record<string, string>} data
     * @returns {Promise<Result<ValidationErrors|undefined>>}
     */
    login: (data) => request("/auth/login", "POST", data),
    /**
     * @returns {Promise<Result<undefined>>}
     */
    logout: () => request("/auth/logout", "POST", {}),
    /**
     * @returns {Promise<Result<AuthState>>}
     */
    check: () => request("/auth/status", "GET"),
  },
  courses: {
    /**
     * @returns {Promise<Result<Course[]>>}
     */
    getWithAssignments: () => request("/courses?include=assignments", "GET"),
    /**
     * @param {string} title
     * @returns {Promise<Result<Course>>}
     */
    create: (title) => request("/courses", "POST", { title }),
  },
  assignments: {
    /**
     * @param {number} courseId
     * @param {string} title
     * @param {string} dueDate
     * @returns {Promise<Result<Assignment>>}
     */
    create: (courseId, title, dueDate) =>
      request(`/courses/${courseId}/assignments`, "POST", { title, dueDate }),
  },
  submissions: {
    /**
     * @param {number} assignmentId
     * @returns {Promise<Result<Submission[]>>}
     */
    get: (assignmentId) =>
      request(`/assignments/${assignmentId}/submissions`, "GET"),
    /**
     * @param {number} assignmentId
     * @returns {Promise<Result<Submission>>}
     */
    create: (assignmentId) =>
      request(`/assignments/${assignmentId}/submissions`, "POST", {}),
    /**
     * @param {number} submissionId
     * @param {number} grade
     * @returns {Promise<Result<undefined>>}
     */
    updateGrade: (submissionId, grade) =>
      request(`/submissions/${submissionId}/grade`, "PATCH", { grade }),
    /**
     * @param {number} submissionId
     * @param {FormData} formData
     * @returns {Promise<Result<Submission>>}
     */
    uploadFile: (submissionId, formData) => {
      // formData.append('assignmentId', assignmentId.toString());
      return request(`/submissions/${submissionId}/upload`, "POST", formData);
    },
  },
};

/**
 * @param {string} path
 * @param {string} method
 * @param {object} [data]
 * @returns {Promise<Result<?>>}
 */
async function request(path, method = "GET", data) {
  /** @type {JQuery.AjaxSettings} */
  let ajaxOptions;

  if (data instanceof FormData) {
    ajaxOptions = {
      method,
      dataType: "json",
      data: data,
      processData: false,
      contentType: false,
    };
  } else {
    ajaxOptions = {
      method,
      dataType: "json",
      contentType:
        method === "GET" ? undefined : "application/json; charset=utf-8",
      data: data ? JSON.stringify(data) : undefined,
    };
  }

  try {
    const url = `/prototype/api${path}`;
    const response = await $.ajax(url, ajaxOptions);
    return {
      success: true,
      message: response.message,
      data: response.data,
    };
  } catch (/** @type {any} */ error) {
    return {
      success: false,
      message:
        error.responseJSON?.message ||
        "An unexpected error occurred. Please try again later.",
      data: error.responseJSON?.data,
    };
  }
}
