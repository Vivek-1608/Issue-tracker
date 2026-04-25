const express = require("express");
const router = express.Router();

const {
  createIssue,
  getIssues,
  updateIssueStatus,
} = require("../controllers/issueController");

router.post("/", createIssue);
router.get("/", getIssues);
router.patch("/:id", updateIssueStatus);

module.exports = router;