import { CURRICULUM_MODULES } from '../data/curriculum';
import { GLOSSARY_TERMS, R_FUNCTION_REFERENCE } from '../data/glossary';
import { ALL_LESSONS } from '../data/lessons';
import { GUIDED_PROJECTS } from '../data/projects';

export function searchPlatform(query) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return [];

  const results = [];

  for (const mod of CURRICULUM_MODULES) {
    if (
      mod.title.toLowerCase().includes(q) ||
      mod.description.toLowerCase().includes(q) ||
      mod.topics.some((t) => t.toLowerCase().includes(q))
    ) {
      results.push({
        id: `mod-${mod.id}`,
        type: 'Module',
        title: `Module ${mod.number}: ${mod.title}`,
        subtitle: `${mod.level} · ${mod.lessonIds.length} lessons`,
        to: `/courses/${mod.id}`,
      });
    }
  }

  for (const lesson of ALL_LESSONS) {
    const inTitle = lesson.title.toLowerCase().includes(q);
    const inIntro = lesson.simpleExplanation.toLowerCase().includes(q);
    const inTerms = lesson.terminology.some(
      (t) => t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q)
    );
    if (inTitle || inIntro || inTerms) {
      results.push({
        id: `lesson-${lesson.id}`,
        type: 'Lesson',
        title: lesson.title,
        subtitle: `Module ${lesson.moduleId.replace('m', '')} · ${lesson.duration}`,
        to: `/lesson/${lesson.id}`,
      });
    }
  }

  for (const term of GLOSSARY_TERMS) {
    if (
      term.term.toLowerCase().includes(q) ||
      term.simpleDefinition.toLowerCase().includes(q) ||
      term.category.toLowerCase().includes(q)
    ) {
      results.push({
        id: `term-${term.id}`,
        type: 'Glossary',
        title: term.term,
        subtitle: `${term.category} · ${term.simpleDefinition.slice(0, 65)}...`,
        to: `/glossary?tab=terms&q=${encodeURIComponent(term.term)}`,
      });
    }
  }

  for (const fn of R_FUNCTION_REFERENCE) {
    if (
      fn.name.toLowerCase().includes(q) ||
      fn.package.toLowerCase().includes(q) ||
      fn.purpose.toLowerCase().includes(q)
    ) {
      results.push({
        id: `fn-${fn.id}`,
        type: 'Function',
        title: fn.name,
        subtitle: `Package: ${fn.package} · ${fn.purpose}`,
        to: `/glossary?tab=functions&q=${encodeURIComponent(fn.name)}`,
      });
    }
  }

  for (const proj of GUIDED_PROJECTS) {
    if (
      proj.title.toLowerCase().includes(q) ||
      proj.domain.toLowerCase().includes(q) ||
      proj.tools.some((t) => t.toLowerCase().includes(q))
    ) {
      results.push({
        id: `proj-${proj.id}`,
        type: 'Project',
        title: `Project ${proj.number}: ${proj.title}`,
        subtitle: `${proj.domain} · ${proj.level}`,
        to: `/projects#${proj.id}`,
      });
    }
  }

  return results.slice(0, 14);
}
