const fs = require("fs");
const path = require("path");

// Import validator
const validateMemo = require("./validator");

const onboardingFolder = path.join(__dirname, "../dataset/onboarding");
const onboardingFiles = fs.readdirSync(onboardingFolder);

onboardingFiles.forEach((file) => {
  if (!file.endsWith(".txt")) return;

  const accountId = file.replace("onboarding_", "").replace(".txt", "");

  const onboardingPath = path.join(onboardingFolder, file);
  const onboardingText = fs.readFileSync(onboardingPath, "utf-8").toLowerCase();

  const v1Path = path.join(
    __dirname,
    `../outputs/accounts/account_${accountId}/v1/memo.json`
  );

  if (!fs.existsSync(v1Path)) {
    console.log(`Skipping account_${accountId} (v1 memo not found)`);
    return;
  }

  const v1Memo = JSON.parse(fs.readFileSync(v1Path, "utf-8"));

  // Clone v1 → v2
  let v2Memo = JSON.parse(JSON.stringify(v1Memo));

  // 🔥 CRITICAL FIX — clear inherited validation issues
  v2Memo.questions_or_unknowns = [];

  let changes = [];

  // ---- TIMEZONE UPDATE ----
  if (onboardingText.includes("central time")) {
    if (v2Memo.business_hours.timezone !== "Central Time") {
      changes.push({
        field: "business_hours.timezone",
        old_value: v2Memo.business_hours.timezone,
        new_value: "Central Time"
      });
      v2Memo.business_hours.timezone = "Central Time";
    }
  }

  // ---- ROUTING UPDATE ----
  if (onboardingText.includes("phone tree")) {
    if (!v2Memo.emergency_routing_rules.order.includes("Phone tree")) {
      changes.push({
        field: "emergency_routing_rules.order",
        old_value: v2Memo.emergency_routing_rules.order,
        new_value: ["Phone tree"]
      });
      v2Memo.emergency_routing_rules.order = ["Phone tree"];
    }
  }

  // ---- TIMEOUT UPDATE ----
  if (onboardingText.includes("45 seconds")) {
    if (v2Memo.call_transfer_rules.timeout_seconds !== 45) {
      changes.push({
        field: "call_transfer_rules.timeout_seconds",
        old_value: v2Memo.call_transfer_rules.timeout_seconds,
        new_value: 45
      });
      v2Memo.call_transfer_rules.timeout_seconds = 45;
    }
  }

  // ---- INTEGRATION CONSTRAINT ----
  const constraint = "Never create sprinkler jobs in ServiceTrade";

  if (onboardingText.includes("never create sprinkler jobs")) {
    if (!v2Memo.integration_constraints.includes(constraint)) {
      v2Memo.integration_constraints.push(constraint);
      changes.push({
        field: "integration_constraints",
        new_value: constraint
      });
    }
  }

  // 🔎 Recalculate validation cleanly
  v2Memo = validateMemo(v2Memo);

  // Ensure v2 folder exists
  const v2Folder = path.join(
    __dirname,
    `../outputs/accounts/account_${accountId}/v2`
  );

  fs.mkdirSync(v2Folder, { recursive: true });

  // Save v2 memo
  const v2Path = path.join(v2Folder, "memo.json");
  fs.writeFileSync(v2Path, JSON.stringify(v2Memo, null, 2));

  // Save changelog
  const changeLogPath = path.join(
    __dirname,
    `../outputs/accounts/account_${accountId}/changes.json`
  );

  fs.writeFileSync(changeLogPath, JSON.stringify(changes, null, 2));

  console.log(`v2 memo generated for account_${accountId}`);
});