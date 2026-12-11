/** Tests propres à la séquence « La familia » : réponses attendues, accents, variantes acceptées, dessins. */
import { describe, expect, it } from 'vitest';
import { judgeQuestion } from '../src/engine/questions';
import type { Question } from '../src/engine/schema';
import { figureName, isFigure } from '../src/ui/figures';
import { content } from './helpers';

const c = content();
const q = (id: string): Question => {
  const x = c.questions.find(y => y.id === id);
  if (!x) throw new Error(`question absente : ${id}`);
  return x;
};
const theme = (x: Question) => c.sequence.themes.find(t => t.id === x.theme)!;
/** Réglages de correction tels que le jeu les applique (thème, puis question). */
const judge = (id: string, value: string, mode: 'write' | 'qcm' = 'write') => {
  const x = q(id);
  return judgeQuestion(x, mode, value, {
    ignoreArticles: x.check?.ignoreArticles ?? theme(x).check?.ignoreArticles ?? false,
    optionalSubject: x.check?.optionalSubject ?? theme(x).check?.optionalSubject ?? true,
    accents: 'casi',
  });
};

describe('réponses de la séquence', () => {
  it('ser, tener, llevar : la bonne personne', () => {
    expect(judge('conj-ser-nosotros', 'somos')).toBe('ok');
    expect(judge('conj-tener-ellos', 'tienen')).toBe('ok');
    expect(judge('conj-llevar-el', 'lleva')).toBe('ok');
    expect(judge('conj-llevar-el', 'llevan')).toBe('ko');
    expect(judge('conj-stl-gafas', 'lleva', 'qcm')).toBe('ok');
    expect(judge('conj-stl-gafas', 'tiene', 'qcm')).toBe('ko');
  });
  it('« tiene barba » est accepté comme « lleva barba »', () => {
    expect(judge('conj-stl-barba', 'tiene')).toBe('ok');
    expect(judge('conj-jefe-barba', 'Mis tíos tienen barba')).toBe('ok');
  });
  it('un accent oublié donne « ¡Casi! »', () => {
    expect(judge('conj-vosotros-llevais', 'llevais')).toBe('casi');
    expect(judge('conj-tener-vosotros', 'teneis')).toBe('casi');
    expect(judge('fam-tio-es', 'tio')).toBe('casi');
    expect(judge('pres-preg-cuantos-hermanos', 'Cuantos')).toBe('casi');
    expect(judge('des-acuerdo-9', 'jovenes')).toBe('casi');
  });
  it('accord de l’adjectif : le genre et le nombre comptent', () => {
    expect(judge('des-acuerdo-1', 'alta')).toBe('ok');
    expect(judge('des-acuerdo-1', 'alto')).toBe('ko');
    expect(judge('des-acuerdo-2', 'rubios')).toBe('ok');
    expect(judge('des-acuerdo-5', 'azules')).toBe('ok');
  });
  it('variantes acceptées : pronom sujet, fille ou garçon, article', () => {
    expect(judge('conj-jefe-altos', 'Vosotras sois altas')).toBe('ok');
    expect(judge('conj-jefe-moreno', 'Nosotros tenemos el pelo moreno')).toBe('ok');
    expect(judge('pres-escribe-unico', 'Soy hija única')).toBe('ok');
    expect(judge('fam-abuela-es', 'abuela')).toBe('ok');
    expect(judge('fam-abuela-es', 'la abuela')).toBe('ok');
    expect(judge('pres-lu-hermanos', '2')).toBe('ok');
  });
});

describe('contenu de la séquence', () => {
  it('chaque dessin « svg: » cité dans le contenu existe, et a une description pour les lecteurs d’écran', () => {
    const refs = [
      ...c.enemies.map(e => e.emoji),
      ...c.items.map(i => i.emoji),
      ...c.questions.map(x => x.emoji ?? ''),
      ...c.questions.flatMap(x => (x.type === 'association' ? x.pairs.map(p => p[1]) : [])),
    ].filter(e => e.startsWith('svg:'));
    expect(refs.length).toBeGreaterThan(20);
    for (const r of refs) {
      expect(isFigure(r), r).toBe(true);
      expect(figureName(r), r).not.toBe(r);
    }
  });
  it('un mot-clé de portrait inconnu est refusé', () => {
    expect(isFigure('svg:retrato-rubio-largo')).toBe(true);
    expect(isFigure('svg:retrato-rubio-violeta')).toBe(false);
    expect(isFigure('svg:ojos-rosas')).toBe(false);
  });
  it('chaque scène peut être réalisée (pas plus de personnes par génération que de places)', () => {
    for (const x of c.questions) {
      if (x.type !== 'scene') continue;
      const d = c.scenes.decors.find(y => y.id === x.scene.decor)!;
      for (const [row] of d.rows) expect(x.scene.items.filter(i => i.row === row).length, x.id).toBeLessThanOrEqual(d.cols.length);
    }
  });
  it('chaque question a une correction expliquée et une source', () => {
    for (const x of c.questions) {
      expect(x.explanation.length, x.id).toBeGreaterThan(3);
      expect(x.source, x.id).toBe('contenu-familia');
    }
  });
  it('les quatre thèmes ont des questions de niveau 1, 2 et 3', () => {
    for (const t of ['vocabulario', 'descripcion', 'conjugacion', 'presentar'])
      for (const l of [1, 2, 3]) expect(c.questions.some(x => x.theme === t && x.level === l && !x.disabled), `${t} ${l}`).toBe(true);
  });
});
