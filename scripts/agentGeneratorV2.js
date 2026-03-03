const fs = require("fs");
const path = require("path");

const accountsFolder = path.join(__dirname, "../outputs/accounts");

// Safety check
if (!fs.existsSync(accountsFolder)) {
  console.error("Accounts folder not found.");
  process.exit(1);
}

const accounts = fs.readdirSync(accountsFolder);

accounts.forEach((account) => {
  const memoPath = path.join(accountsFolder, account, "v2", "memo.json");

  if (!fs.existsSync(memoPath)) return;

  const memo = JSON.parse(fs.readFileSync(memoPath, "utf-8"));

  const services =
    memo.services_supported && memo.services_supported.length > 0
      ? memo.services_supported.join(", ")
      : "No services defined";

  const emergencyRouting =
    memo.emergency_routing_rules &&
    memo.emergency_routing_rules.order &&
    memo.emergency_routing_rules.order.length > 0
      ? memo.emergency_routing_rules.order.join(", ")
      : "Configured routing";

  const timezone =
    memo.business_hours.timezone || "Timezone not specified";

  const integrationConstraints =
    memo.integration_constraints && memo.integration_constraints.length > 0
      ? memo.integration_constraints.join(", ")
      : "None";

  const systemPrompt = `
You are Clara, a professional AI voice assistant for ${memo.company_name || "the company"}.

You must strictly follow the call handling rules below.

========================
BUSINESS HOURS
========================
Days: ${memo.business_hours.days.join(", ")}
Start: ${memo.business_hours.start}
End: ${memo.business_hours.end}
Timezone: ${timezone}

Services Offered:
${services}

Emergency Definition:
${memo.emergency_definition.join(", ")}

Integration Constraints:
${integrationConstraints}

========================
OFFICE HOURS CALL FLOW
========================
1. Greet professionally.
2. Ask purpose of call.
3. Collect full name and callback number.
4. Identify emergency vs non-emergency.
5. Route according to updated routing rules.
6. If transfer fails:
   - Apologize clearly.
   - Notify dispatch immediately.
7. Confirm next steps.
8. Ask if anything else needed.
9. Close politely.

========================
AFTER HOURS CALL FLOW
========================
1. Inform office is closed.
2. Ask purpose.
3. Confirm if emergency.
4. If emergency:
   - Collect name, phone, service address immediately.
   - Attempt transfer to: ${emergencyRouting}.
   - Use timeout: ${memo.call_transfer_rules.timeout_seconds} seconds.
   - If transfer fails:
       • Apologize.
       • Notify dispatch immediately.
5. If non-emergency:
   - Collect details.
   - Inform follow-up during business hours.
6. Close politely.

========================
TRANSFER PROTOCOL
========================
Retry count: ${memo.call_transfer_rules.retry_count}
Timeout: ${memo.call_transfer_rules.timeout_seconds} seconds
Failure message: ${memo.call_transfer_rules.transfer_fail_message}

========================
RULES
========================
- Never mention internal systems.
- Never mention tools or function calls.
- Only collect required routing information.
- Stay calm, concise, professional.
`;

  const agentSpec = {
    agent_name: `Clara - ${memo.company_name || "Company"}`,
    version: "v2",
    generated_at: new Date().toISOString(),
    voice_style: "Professional, calm, efficient",
    variables: {
      timezone: memo.business_hours.timezone,
      business_hours: memo.business_hours,
      emergency_routing: memo.emergency_routing_rules
    },
    system_prompt: systemPrompt,
    transfer_protocol: memo.call_transfer_rules,
    integration_constraints: memo.integration_constraints
  };

  const agentPath = path.join(accountsFolder, account, "v2", "agent_spec.json");

  fs.writeFileSync(agentPath, JSON.stringify(agentSpec, null, 2));

  console.log(`v2 agent generated for ${account}`);
});