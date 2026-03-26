const timestamp = () => new Date().toISOString();

const info = (message) => {
  console.log(`[INFO] ${timestamp()} - ${message}`);
};

const error = (message) => {
  console.error(`[ERROR] ${timestamp()} - ${message}`);
};

module.exports = {
  info,
  error
};
