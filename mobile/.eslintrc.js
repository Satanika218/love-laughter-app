module.exports = {
  root: true,
  extends: ['@react-native-community', 'prettier'],
  rules: {
    'no-unused-vars': 'warn',
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }]
  }
};

