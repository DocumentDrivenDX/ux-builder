/* Whether a palette is good: the theme checks (guidelines/rules.json's theme and colour
   rules) and the WCAG contrast measure, for a tool that makes palettes and must not
   offer one that breaks a rule. */
export { CHECKS, checkAppearance, checkTheme, isRed } from "../../tools/theme-rules.mjs";
export { ratio, solid } from "../../tools/contrast.mjs";
