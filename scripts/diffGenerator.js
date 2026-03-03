const fs = require("fs");
const path = require("path");

const accountsFolder = path.join(__dirname, "../outputs/accounts");

if (!fs.existsSync(accountsFolder)) {
  console.error("Accounts folder not found.");
  process.exit(1);
}

const accounts = fs.readdirSync(accountsFolder);

const getDifferences = (obj1, obj2, parentKey = "") => {
  let differences = [];

  const keys = new Set([
    ...Object.keys(obj1 || {}),
    ...Object.keys(obj2 || {}),
  ]);

  keys.forEach((key) => {
    const fullKey = parentKey ? `${parentKey}.${key}` : key;

    const val1 = obj1 ? obj1[key] : undefined;
    const val2 = obj2 ? obj2[key] : undefined;

    if (
      typeof val1 === "object" &&
      val1 !== null &&
      typeof val2 === "object" &&
      val2 !== null &&
      !Array.isArray(val1) &&
      !Array.isArray(val2)
    ) {
      differences = differences.concat(
        getDifferences(val1, val2, fullKey)
      );
    } else {
      if (JSON.stringify(val1) !== JSON.stringify(val2)) {
        differences.push(fullKey);
      }
    }
  });

  return differences;
};

accounts.forEach((account) => {
  const v1Path = path.join(accountsFolder, account, "v1", "memo.json");
  const v2Path = path.join(accountsFolder, account, "v2", "memo.json");

  if (!fs.existsSync(v1Path) || !fs.existsSync(v2Path)) return;

  const v1Memo = JSON.parse(fs.readFileSync(v1Path, "utf-8"));
  const v2Memo = JSON.parse(fs.readFileSync(v2Path, "utf-8"));

  const changedFields = getDifferences(v1Memo, v2Memo);

  const diffReport = {
    account,
    total_changes: changedFields.length,
    changed_fields: changedFields,
    generated_at: new Date().toISOString(),
  };

  const diffPath = path.join(accountsFolder, account, "diff-report.json");

  fs.writeFileSync(diffPath, JSON.stringify(diffReport, null, 2));

  console.log(`Diff generated for ${account}`);
});