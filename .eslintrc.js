module.exports = {
  extends: ["react-app", "airbnb", "plugin:react/recommended"],
  env: {
    browser: true,
    jest: true,
  },
  rules: {
    "react/jsx-filename-extension": "off",
    "no-underscore-dangle": "off",
    "react/destructuring-assignment": "off",
    "no-mixed-operators": "off",
    "no-case-declarations": "off",
    "react/prop-types": "off",
    "react/display-name": "off",
    "no-extra-boolean-cast": "off",
    "no-console": "warn",
    "react/jsx-one-expression-per-line": "off",
    "react/react-in-jsx-scope": "off",
    "arrow-body-style": "off",
    "react/function-component-definition": "off",
    "import/no-named-as-default": "off",
    "no-irregular-whitespace": "off",
    "react/static-property-placement": "off",
    "no-plusplus": "off",
    "no-else-return": "off",
    "no-unused-expressions": "off",
    "react/jsx-props-no-spreading": "off",
    "default-param-last": "off",
  },
  settings: {
    react: {
      version: "detect",
    },
  },
  overrides: [
    {
      files: ["**/*.test.js", "**/setupTests.js"],
      rules: {
        "import/no-extraneous-dependencies": "off",
      },
    },
  ],
};
