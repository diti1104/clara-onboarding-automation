const getTimestamp = () => {
  return new Date().toISOString();
};

const log = (level, message) => {
  console.log(`[${getTimestamp()}] [${level}] ${message}`);
};

module.exports = {
  info: (msg) => log("INFO", msg),
  success: (msg) => log("SUCCESS", msg),
  error: (msg) => log("ERROR", msg),
};