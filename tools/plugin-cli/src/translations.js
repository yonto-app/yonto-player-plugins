import { transformSync } from 'esbuild';

/**
 * The words in a manifest's `translations` that the plugin never says: no configSchema label, placeholder or option
 * label, and no string literal in its code. An edited sentence leaves its old translation behind, and the new words
 * then reach every viewer untranslated with nothing to say so.
 *
 * A literal is looked for in each quote with the comments gone, so neither a sentence a plugin builds from pieces nor
 * one it only mentions in a comment counts as said.
 */
export function unsaidTranslations(manifest, sources) {
  const form = new Set((manifest.configSchema ?? []).flatMap((field) => [
    field.label,
    field.placeholder,
    ...(field.options ?? []).map((option) => option.label),
  ]));
  const code = Object.values(sources).map(withoutComments).join('\n');
  return Object.keys(manifest.translations ?? {})
    .filter((words) => !form.has(words) && !literalsOf(words).some((literal) => code.includes(literal)));
}

// The header goes with the comments: it is one. A file that does not parse is lint's to name, further on.
function withoutComments(text) {
  try {
    return transformSync(text, { charset: 'utf8', legalComments: 'none' }).code;
  } catch {
    return text;
  }
}

function literalsOf(words) {
  const escaped = words.replaceAll('\\', '\\\\');
  return [
    `'${escaped.replaceAll("'", "\\'")}'`,
    `"${escaped.replaceAll('"', '\\"')}"`,
    `\`${escaped.replaceAll('`', '\\`')}\``,
  ];
}
