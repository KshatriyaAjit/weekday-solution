export default {
  testEnvironment: "node",
  transform: {}, // disable Babel, since we're using native ES modules
  verbose: true,
  collectCoverage: true,
  collectCoverageFrom: ["src/**/*.js"]
};
