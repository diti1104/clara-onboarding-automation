function validateMemo(memo) {
  let questions = memo.questions_or_unknowns || [];

  if (!memo.company_name) {
    questions.push("Company name not specified");
  }

  if (!memo.business_hours.timezone) {
    questions.push("Timezone not specified");
  }

  if (!memo.business_hours.start || !memo.business_hours.end) {
    questions.push("Business hours incomplete");
  }

  if (!memo.services_supported || memo.services_supported.length === 0) {
    questions.push("Services supported not clearly defined");
  }

  if (!memo.emergency_definition || memo.emergency_definition.length === 0) {
    questions.push("Emergency definition unclear");
  }

  memo.questions_or_unknowns = [...new Set(questions)];
  return memo;
}

module.exports = validateMemo;