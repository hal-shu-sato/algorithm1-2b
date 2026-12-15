/** @type {import('prettier').Config} */
module.exports = {
  singleQuote: true,
  plugins: [
    '@ianvs/prettier-plugin-sort-imports',
    'prettier-plugin-packagejson',
  ],
  importOrder: [
    '<BUILTIN_MODULES>',
    '',
    '^react$',
    '',
    '^react-dom',
    '',
    '<THIRD_PARTY_MODULES>',
    '',
    '^@/(.*)$',
    '',
    '^[./]',
  ],
};
