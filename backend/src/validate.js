// validate.js: checks task data BEFORE it reaches the database.
// Returns an error message (text) if something is wrong, or null if all is fine.
// forUpdate = true means fields may be missing (PATCH sends only some).

const PRIORITIES = ["Low", "Medium", "High"];
const STATUSES = ["Pending", "Done"];
const FIELDS = ["title", "description", "priority", "dueDate", "status"];

// true only for a real calendar date written as YYYY-MM-DD (e.g. 2026-02-30 is false)
function isValidDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value + "T00:00:00Z");
  return !isNaN(d) && d.toISOString().slice(0, 10) === value;
}

function checkTask(body, forUpdate = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return "Send a JSON body";

  if (forUpdate && !FIELDS.some((f) => body[f] !== undefined)) {
    return "Send at least one field to update: " + FIELDS.join(", ");
  }

  // title: required, text, not empty
  if (!forUpdate || body.title !== undefined) {
    if (typeof body.title !== "string" || body.title.trim() === "") {
      return "title is required and cannot be empty";
    }
    if (body.title.trim().length > 100) return "title must be 100 characters or less";
  }

  // description: optional, but must be text if sent
  if (body.description !== undefined && typeof body.description !== "string") {
    return "description must be text";
  }

  // priority: required, one of Low / Medium / High
  if (!forUpdate || body.priority !== undefined) {
    if (!PRIORITIES.includes(body.priority)) {
      return "priority is required and must be Low, Medium or High";
    }
  }

  // dueDate: required, a real date
  if (!forUpdate || body.dueDate !== undefined) {
    if (!isValidDate(body.dueDate)) {
      return "dueDate is required and must be a valid date (YYYY-MM-DD)";
    }
  }

  // status: optional on create (default Pending), must be Pending or Done
  if (body.status !== undefined && !STATUSES.includes(body.status)) {
    return "status must be Pending or Done";
  }

  return null;
}

// Keep only the fields we know, and trim the text ones
function pickTask(body) {
  const task = {};
  for (const f of FIELDS) {
    if (body[f] !== undefined) task[f] = typeof body[f] === "string" ? body[f].trim() : body[f];
  }
  return task;
}

// id from the URL must be a positive whole number
function isValidId(id) {
  return /^\d+$/.test(id) && Number(id) > 0;
}

module.exports = { checkTask, pickTask, isValidId };