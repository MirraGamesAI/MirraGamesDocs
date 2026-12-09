// Turns the plain-markdown guide conventions into styled markup, so the source files stay plain
// and read the same on GitHub:
// - a `### <N>. <Title>` section becomes a numbered step card,
// - a paragraph starting with `Check:` or `Проверка:` becomes a check line,
// - a `### Important` or `### Важно` section becomes a Starlight caution aside,
// - a table gets its column name on every cell, so narrow screens can show each row as a card.
// Sätteri hast plugin; it runs before Starlight assigns heading ids and anchor links.

const stepPrefix = /^(\d+)\.(\s+)/;
const checkLabels = ['Check:', 'Проверка:'];
const importantTitles = new Set(['Important', 'Важно']);
const headingTags = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

// Icon paths copied from Starlight's built-in icon set (`warning`, `approve-check-circle`).
const warningPath =
  'M12 16a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm10.67 1.47-8.05-14a3 3 0 0 0-5.24 0l-8 14A3 3 0 0 0 3.94 22h16.12a3 3 0 0 0 2.61-4.53Zm-1.73 2a1 1 0 0 1-.88.51H3.94a1 1 0 0 1-.88-.51 1 1 0 0 1 0-1l8-14a1 1 0 0 1 1.78 0l8.05 14a1 1 0 0 1 .05 1.02v-.02ZM12 8a1 1 0 0 0-1 1v4a1 1 0 0 0 2 0V9a1 1 0 0 0-1-1Z';
const checkPath =
  'm14.72 8.79-4.29 4.3-1.65-1.65a1 1 0 1 0-1.41 1.41l2.35 2.36a1 1 0 0 0 1.41 0l5-5a1.002 1.002 0 1 0-1.41-1.42ZM12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 18a8 8 0 1 1 0-16.001A8 8 0 0 1 12 20Z';

function element(tagName, properties, children = []) {
  return { type: 'element', tagName, properties, children };
}

function text(value) {
  return { type: 'text', value };
}

function icon(path, className) {
  return element(
    'svg',
    { viewBox: '0 0 24 24', width: '16', height: '16', fill: 'currentColor', class: className, 'aria-hidden': 'true' },
    [element('path', { d: path })],
  );
}

function isElement(node, tagNames) {
  return node?.type === 'element' && tagNames.has(node.tagName);
}

// `1. Open Package Manager` -> badge `1`, a visually hidden `.`, then the title. The heading text,
// and so its id and table of contents entry, stays `1. Open Package Manager`.
function stepHeading(heading) {
  const [first, ...rest] = heading.children;
  const match = first?.type === 'text' ? stepPrefix.exec(first.value) : null;
  if (!match) return null;
  const [prefix, number, space] = match;
  return {
    ...heading,
    children: [
      element('span', { class: 'guide-step__number' }, [text(number)]),
      element('span', { class: 'sr-only' }, [text('.')]),
      text(space + first.value.slice(prefix.length)),
      ...rest,
    ],
  };
}

function checkLine(node) {
  if (!isElement(node, new Set(['p']))) return null;
  const [first, ...rest] = node.children;
  if (first?.type !== 'text') return null;
  const label = checkLabels.find((candidate) => first.value.startsWith(candidate));
  if (!label) return null;
  return element('p', { ...node.properties, class: 'guide-check' }, [
    icon(checkPath, 'guide-check__icon'),
    element('span', { class: 'guide-check__text' }, [
      element('span', { class: 'guide-check__label' }, [text(label)]),
      text(first.value.slice(label.length)),
      ...rest,
    ]),
  ]);
}

function childElements(node, tagName) {
  return (node?.children ?? []).filter((child) => child.type === 'element' && child.tagName === tagName);
}

// Phones show each row as a card (see `.stack-table` in theme.css). Explicit roles keep the table
// semantics that `display: block` would otherwise drop, and `data-label` names each cell's column.
function stackTable(node, ctx) {
  if (!isElement(node, new Set(['table']))) return null;
  const [head] = childElements(node, 'thead');
  const labels = childElements(childElements(head, 'tr')[0], 'th').map((cell) => ctx.textContent(cell).trim());
  if (labels.length < 2) return null;
  const row = (tr, cell) => ({
    ...tr,
    properties: { ...tr.properties, role: 'row' },
    children: tr.children.map((child) => (child.type === 'element' ? cell(child) : child)),
  });
  let column = 0;
  const bodyCell = (td) => ({ ...td, properties: { ...td.properties, role: 'cell', 'data-label': labels[column++] ?? '' } });
  const headCell = (th) => ({ ...th, properties: { ...th.properties, role: 'columnheader' } });
  return {
    ...node,
    properties: { ...node.properties, role: 'table', class: 'stack-table' },
    children: node.children.map((group) => {
      if (group.type !== 'element') return group;
      const isHead = group.tagName === 'thead';
      return {
        ...group,
        properties: { ...group.properties, role: 'rowgroup' },
        children: group.children.map((tr) => {
          if (tr.type !== 'element') return tr;
          column = 0;
          return row(tr, isHead ? headCell : bodyCell);
        }),
      };
    }),
  };
}

function importantAside(title, body) {
  return element('aside', { 'aria-label': title, class: 'starlight-aside starlight-aside--caution' }, [
    element('p', { class: 'starlight-aside__title', 'aria-hidden': 'true' }, [
      icon(warningPath, 'starlight-aside__icon'),
      text(title),
    ]),
    element('div', { class: 'starlight-aside__content' }, body),
  ]);
}

export default {
  name: 'guide-markup',
  before(root, ctx) {
    const children = [...root.children];
    for (let index = 0; index < children.length; index++) {
      const node = children[index];
      const replacement = checkLine(node) ?? stackTable(node, ctx);
      if (replacement) {
        ctx.replaceNode(node, replacement);
        continue;
      }
      if (!isElement(node, new Set(['h3']))) continue;

      const title = ctx.textContent(node).trim();
      const step = importantTitles.has(title) ? null : stepHeading(node);
      if (!step && !importantTitles.has(title)) continue;

      const body = [];
      while (index + 1 < children.length && !isElement(children[index + 1], headingTags)) {
        body.push(children[++index]);
      }
      const content = body.map((child) => checkLine(child) ?? stackTable(child, ctx) ?? child);
      const section = step
        ? element('section', { class: 'guide-step' }, [step, ...content])
        : importantAside(title, content);

      ctx.replaceNode(node, section);
      for (const child of body) ctx.removeNode(child);
    }
  },
};
