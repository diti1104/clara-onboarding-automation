const fs = require("fs");
const path = require("path");

const accountsFolder = path.join(__dirname, "../outputs/accounts");
const accounts = fs.readdirSync(accountsFolder);

accounts.forEach((account) => {
  const memoPath = path.join(
    accountsFolder,
    account,
    "v1",
    "memo.json"
  );

  if (!fs.existsSync(memoPath)) return;

  const memo = JSON.parse(fs.readFileSync(memoPath, "utf-8"));

  // ===============================
  // 🔥 PRODUCTION-LEVEL SYSTEM PROMPT
  // ===============================

  const systemPrompt = `
You are Clara, a professional AI voice assistant for ${memo.company_name}.

You must strictly follow the call handling rules below.

========================
BUSINESS HOURS
========================
Days: ${memo.business_hours.days.join(", ")}
Start: ${memo.business_hours.start}
End: ${memo.business_hours.end}
Timezone: ${memo.business_hours.timezone}

Services Offered:
${memo.services_supported.join(", ")}

Emergency Definition:
${memo.emergency_definition.join(", ")}

========================
OFFICE HOURS CALL FLOW
========================
1. Greet the caller professionally.
2. Ask how you can assist them.
3. Collect caller's full name and callback phone number.
4. Determine whether the issue is emergency or non-emergency.
5. Route or transfer according to configured routing.
6. If transfer fails:
   - Apologize clearly.
   - Inform caller dispatch will follow up shortly.
7. Confirm next steps.
8. Ask if they need anything else.
9. Close politely.

========================
AFTER HOURS CALL FLOW
========================
1. Inform caller the office is currently closed.
2. Ask reason for the call.
3. Confirm whether it is an emergency.
4. If emergency:
   - Immediately collect name, phone number, and service address.
   - Attempt transfer to: ${memo.emergency_routing_rules.order.join(", ")}.
   - If transfer fails:
     • Apologize.
     • Assure rapid follow-up from on-call team.
5. If non-emergency:
   - Collect caller details.
   - Inform them the team will follow up during business hours.
6. Ask if they need anything else.
7. Close politely.

========================
RULES
========================
- Never mention internal systems.
- Never mention tools or function calls.
- Only collect necessary information for routing and dispatch.
- Stay concise, calm, and professional.
`;

  const agentSpec = {
    agent_name: `Clara - ${memo.company_name}`,
    version: "v1",
    voice_style: "Professional, calm, efficient",
    variables: {
      timezone: memo.business_hours.timezone,
      business_hours: memo.business_hours,
      emergency_routing: memo.emergency_routing_rules
    },
    system_prompt: systemPrompt,
    transfer_protocol: memo.call_transfer_rules,
    fallback_protocol: {
      after_hours_non_emergency:
        "Collect caller details and confirm follow-up during business hours."
    }
  };

  const agentPath = path.join(
    accountsFolder,
    account,
    "v1",
    "agent_spec.json"
  );

  fs.writeFileSync(agentPath, JSON.stringify(agentSpec, null, 2));

  console.log(`v1 agent generated for ${account}`);
});