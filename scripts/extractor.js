const fs = require("fs");
const path = require("path");

// Import validator
const validateMemo = require("./validator");

const demoFolder = path.join(__dirname, "../dataset/demo");
const demoFiles = fs.readdirSync(demoFolder);

// Loop through all demo files
demoFiles.forEach((file) => {
  if (!file.endsWith(".txt")) return;

  const accountId = file.replace("demo_", "").replace(".txt", "");
  const accountFolder = path.join(
    __dirname,
    `../outputs/accounts/account_${accountId}/v1`
  );

  // Ensure folder exists
  fs.mkdirSync(accountFolder, { recursive: true });

  const transcriptPath = path.join(demoFolder, file);
  const transcript = fs.readFileSync(transcriptPath, "utf-8").toLowerCase();

  let companyName = "";
  let businessHours = {
    days: [],
    start: "",
    end: "",
    timezone: ""
  };
  let services = [];
  let emergencyDefinition = [];
  let questions = [];

  // Company detection
  if (transcript.includes("fire services")) {
    companyName = "Detected Fire Services Company";
  }

  // Business hours detection
  if (transcript.includes("monday") && transcript.includes("friday")) {
    businessHours.days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  }

  if (transcript.includes("8 am")) {
    businessHours.start = "08:00";
  }

  if (transcript.includes("5 pm")) {
    businessHours.end = "17:00";
  }

  // Services detection
  if (transcript.includes("sprinkler")) services.push("Sprinkler Systems");
  if (transcript.includes("fire alarm")) services.push("Fire Alarms");
  if (transcript.includes("extinguisher")) services.push("Extinguisher Inspections");

  // Emergency detection
  if (transcript.includes("sprinkler leak")) {
    emergencyDefinition.push("Active sprinkler leak");
  }

  if (transcript.includes("fire alarm")) {
    emergencyDefinition.push("Fire alarm triggered");
  }

  const memo = {
    account_id: `account_${accountId}`,
    company_name: companyName,
    business_hours: businessHours,
    office_address: "",
    services_supported: services,
    emergency_definition: emergencyDefinition,
    emergency_routing_rules: {
      route_type: "",
      order: [],
      fallback: ""
    },
    non_emergency_routing_rules: {},
    call_transfer_rules: {
      timeout_seconds: 60,
      retry_count: 1,
      transfer_fail_message: "Unable to connect. Our team will call you shortly."
    },
    integration_constraints: [],
    after_hours_flow_summary: "",
    office_hours_flow_summary: "",
    questions_or_unknowns: questions,
    notes: "Auto-generated from demo transcript"
  };

  // 🔎 Validate memo before saving
  const validatedMemo = validateMemo(memo);

  const outputPath = path.join(accountFolder, "memo.json");
  fs.writeFileSync(outputPath, JSON.stringify(validatedMemo, null, 2));

  console.log(`Generated v1 memo for account_${accountId}`);
});