const { execSync } = require("child_process");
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

logger.info("🚀 Starting Clara Automation Pipeline...");

runStep("Step 1: Generating v1 memos...", "node scripts/extractor.js");
runStep("Step 2: Generating v1 agents...", "node scripts/agentGenerator.js");
runStep("Step 3: Applying onboarding updates (v2 memos)...", "node scripts/onboardingUpdate.js");
runStep("Step 4: Generating v2 agents...", "node scripts/agentGeneratorV2.js");

runStep("Step 5: Generating diff reports...", "node scripts/diffGenerator.js");

logger.success("✅ Pipeline completed successfully!");