/**
 * @template T
 * @typedef {Object} Result
 * @property {boolean} success
 * @property {string} message
 * @property {T} data
 */

/**
 * @typedef {Object} AuthState
 * @property {number} userId
 * @property {string} role
 * @property {string} username
 */

/**
 * @typedef {{ [key: string]: string }} ValidationErrors
 */

/**
 * @typedef {Object} Course
 * @property {number} id
 * @property {string} title
 * @property {Assignment[]} assignments
 */

/**
 * @typedef {Object} Assignment
 * @property {number} id
 * @property {number} courseId
 * @property {string} title
 * @property {string} dueDate
 */

/**
 * @typedef {Object} Submission
 * @property {number} id
 * @property {number} assignmentId
 * @property {number} studentId
 * @property {string} filePath
 * @property {number} grade
 * @property {string} submittedAt
 * @property {string} studentName
 */
