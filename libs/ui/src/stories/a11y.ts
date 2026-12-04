/**
 * Story parameters that switch off individual axe rules for one story.
 * Every story still runs the other rules. Keep the reason in a comment at the call site.
 */
export function skipA11yRules(...rules: string[]) {
  return { a11y: { config: { rules: rules.map((id) => ({ id, enabled: false })) } } }
}

/**
 * Known theme-color issue: `destructive` text on its own tint and `primary` as link text
 * miss WCAG AA (4.5:1) in Dark Modern, because themes keep the editors' exact colors.
 * See "Accessibility notes" in design-system/README.md. Remove once the tokens are fixed.
 */
export const knownThemeContrast = skipA11yRules("color-contrast")
