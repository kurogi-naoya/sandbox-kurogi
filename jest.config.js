module.exports = {
  testEnvironment: 'jsdom',
  testMatch: ['**/__tests__/**/*.test.js'],
  collectCoverageFrom: [
    'public/js/**/*.js',
    '!**/node_modules/**'
  ]
};

