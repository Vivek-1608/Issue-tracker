const {
  createIssueService,
  getIssuesService,
  updateIssueStatusService,
} = require("../services/issueService");

// CREATE ISSUE
exports.createIssue = (req, res) => {
  try {
    const issue = createIssueService(req.body);

    res.status(201).json({
      success: true,
      data: issue,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL ISSUES
exports.getIssues = (req, res) => {
  try {
    const issues = getIssuesService();

    res.status(200).json({
      success: true,
      data: issues,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE ISSUE STATUS
exports.updateIssueStatus = (req, res) => {
  try {
    const issue = updateIssueStatusService(
      req.params.id,
      req.body.status
    );

    res.status(200).json({
      success: true,
      data: issue,
    });
  } catch (error) {
    if (error.message === "Issue not found") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};