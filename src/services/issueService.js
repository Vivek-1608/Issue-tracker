const { readData, writeData } = require("../utils/fileHandler");
const { v4: uuidv4 } = require("uuid");

const VALID_STATUSES = ["OPEN", "IN_PROGRESS", "CLOSED"];

// CREATE ISSUE
const createIssueService = ({ title, description, status }) => {
  if (!title || !description) {
    throw new Error("Title and description are required");
  }

  if (status && !VALID_STATUSES.includes(status)) {
    throw new Error("Invalid status value");
  }

  const issues = readData();

  const newIssue = {
    id: uuidv4(),
    title: title.trim(),
    description: description.trim(),
    status: status || "OPEN",
    createdAt: new Date().toISOString(),
  };

  issues.push(newIssue);
  writeData(issues);

  return newIssue;
};

// GET ALL ISSUES
const getIssuesService = () => {
  return readData();
};

// UPDATE ISSUE STATUS
const updateIssueStatusService = (id, status) => {
  if (!status) {
    throw new Error("Status is required");
  }

  if (!VALID_STATUSES.includes(status)) {
    throw new Error("Invalid status value");
  }

  const issues = readData();
  const issue = issues.find((i) => i.id === id);

  if (!issue) {
    throw new Error("Issue not found");
  }

  issue.status = status;
  issue.updatedAt = new Date().toISOString();

  writeData(issues);

  return issue;
};

module.exports = {
  createIssueService,
  getIssuesService,
  updateIssueStatusService,
};