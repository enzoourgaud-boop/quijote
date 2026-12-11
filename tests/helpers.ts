import { parseContent } from '../src/engine/content';
import type { Content } from '../src/engine/schema';
import { readSequence } from '../scripts/read-content';

let cached: Content | null = null;
export function content(): Content {
  if (cached) return cached;
  const { content, issues } = parseContent(readSequence('quijote'));
  if (!content) throw new Error(issues.map(i => `${i.where}: ${i.message}`).join('\n'));
  cached = content;
  return content;
}

/** Le contenu avec une question désactivée de chaque thème (pour tester les désactivations sans dépendre de la banque). */
export function contentWithDisabled(): Content {
  const c = content();
  const off = new Set(c.sequence.themes.map(t => c.questions.find(q => q.theme === t.id && !q.disabled)!.id));
  return { ...c, questions: c.questions.map(q => (off.has(q.id) ? { ...q, disabled: true } : q)) };
}
