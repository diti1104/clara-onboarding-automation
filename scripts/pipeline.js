const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const logger = require("./logger");

const runStep = (title, command) => {
  try {
    logger.info(title);
    const start = Date.now();

    execSync(command, { stdio: "inherit" });

    const duration = ((Date.now() - start) / 1000).toFixed(2);
    logger.success(`${title} completed in ${duration}s`);
  } catch (err) {
    logger.error(`${title} failed`);
    process.exit(1);
  }
};

// ============================
// SUMMARY GENERATOR FUNCTION
// ============================

const generateSummary = () => {
  logger.info("Step 6: Generating summary metrics...");

  const accountsFolder = path.join(__dirname, "../outputs/accounts");

  if (!fs.existsSync(accountsFolder)) {
    logger.error("Accounts folder not found for summary generation.");
    return;
  }

  const accountDirs = fs.readdirSync(accountsFolder);

  let totalChanges = 0;
  let accountsModified = 0;

  accountDirs.forEach((account) => {
    const diffPath = path.join(accountsFolder, account, "diff-report.json");

    if (!fs.existsSync(diffPath)) return;

    const diff = JSON.parse(fs.readFileSync(diffPath, "utf-8"));

    if (diff.total_changes && diff.total_changes > 0) {
      accountsModified++;
      totalChanges += diff.total_changes;
    }
  });

  const summary = {
    total_accounts: accountDirs.length,
    accounts_modified: accountsModified,
    total_changes: totalChanges,
    average_changes_per_account:
      accountDirs.length > 0
        ? Number((totalChanges / accountDirs.length).toFixed(2))
        : 0,
    last_run: new Date().toISOString()
  };

  const summaryPath = path.join(__dirname, "../outputs/summary.json");

  fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2));

  logger.success("Step 6: Summary metrics generated.");
};

// ============================
// PIPELINE START
// ============================

logger.info("🚀 Starting Clara Automation Pipeline...");

runStep("Step 1: Generating v1 memos...", "node scripts/extractor.js");
runStep("Step 2: Generating v1 agents...", "node scripts/agentGenerator.js");
runStep("Step 3: Applying onboarding updates (v2 memos)...", "node scripts/onboardingUpdate.js");
runStep("Step 4: Generating v2 agents...", "node scripts/agentGeneratorV2.js");
runStep("Step 5: Generating diff reports...", "node scripts/diffGenerator.js");

// NEW STEP
generateSummary();

logger.success("✅ Pipeline completed successfully!");