// Turns the plain-markdown checklist conventions into styled markup on the pages under `checklists/`,
// so the source files stay plain and read the same on GitHub:
// - an item `- [ ] A1. `Required` Rule. [1, 2]` gets its id in a column, a tag badge and source links,
// - its `Note:` and `Unity:` sub-lines become labelled notes,
// - a `### A. Title` section gets a letter badge, and a final `(If used)` becomes a mark,
// - the `Checked on` line is followed by a count for each tag, which ChecklistProgress turns into a filter,
// - the numbered entries of the last section (`Sources`) get the anchors `source-<N>` the links point to.
// A page without such items (the older single-file checklists) is left as it is.
// Sätteri hast plugin; it runs before Starlight assigns heading ids and anchor links.

const tagKinds = {
  Required: 'required',
  Recommended: 'recommended',
  Practice: 'practice',
  Обязательно: 'required',
  Рекомендуется: 'recommended',
  Практика: 'practice',
};
const kindOrder = ['required', 'recommended', 'practice'];
const russianTags = new Set(['Обязательно', 'Рекомендуется', 'Практика']);
const strings = {
  en: { all: 'All', filter: 'Show checks by tag', source: 'Source' },
  ru: { all: 'Все', filter: 'Показать проверки по метке', source: 'Источник' },
};

const itemId = /^\s*([A-Z]+\d+)\.\s*$/;
const sectionTitle = /^([A-Z])\.(\s+)(.+?)(?:(\s+)\(([^()]+)\))?$/;
const checkedLine = /^(Checked on|Проверено) \d{4}-\d{2}-\d{2}\./;
const noteLabel = /^(Note|Unity|Примечание):\s*/;
const references = /\s*\[(\d+(?:,\s*\d+)*)\]\s*$/;

function element(tagName, properties, children = []) {
  return { type: 'element', tagName, properties, children };
}

function text(value) {
  return { type: 'text', value };
}

function isElement(node, ...tagNames) {
  return node?.type === 'element' && tagNames.includes(node.tagName);
}

function isBlank(node) {
  return node?.type === 'text' && node.value.trim() === '';
}

function classNames(node) {
  const value = node.properties?.className ?? node.properties?.class ?? [];
  return Array.isArray(value) ? value : String(value).split(/\s+/);
}

function tagBadge(word) {
  return element('span', { class: 'checklist-tag', 'data-tag': tagKinds[word] }, [text(word)]);
}

// Drops the blank text at both ends of an inline run and the spaces around it.
function trimInline(nodes) {
  const trimmed = [...nodes];
  while (isBlank(trimmed[0])) trimmed.shift();
  while (isBlank(trimmed.at(-1))) trimmed.pop();
  if (trimmed[0]?.type === 'text') trimmed[0] = text(trimmed[0].value.replace(/^\s+/, ''));
  const last = trimmed.at(-1);
  if (last?.type === 'text') trimmed[trimmed.length - 1] = text(last.value.replace(/\s+$/, ''));
  return trimmed;
}

// Splits a final `[1, 2]` off an inline run and returns it as links to the Sources entries.
function splitReferences(nodes, page) {
  const last = nodes.at(-1);
  const match = last?.type === 'text' ? references.exec(last.value) : null;
  if (!match) return { content: nodes, links: null };
  const rest = last.value.slice(0, match.index);
  const content = rest ? [...nodes.slice(0, -1), text(rest)] : nodes.slice(0, -1);
  const numbers = match[1].split(/,\s*/);
  const links = element(
    'span',
    { class: 'checklist-refs' },
    numbers.map((number) => {
      const title = page.sources.get(number);
      const properties = { class: 'checklist-ref', href: `#source-${number}`, 'aria-label': `${page.strings.source} ${number}` };
      if (title) properties.title = title;
      return element('a', properties, [text(number)]);
    }),
  );
  return { content, links };
}

function note(item, page) {
  const { content, links } = splitReferences(trimInline(item.children), page);
  const [first, ...rest] = content;
  const label = first?.type === 'text' ? noteLabel.exec(first.value) : null;
  if (!label) return element('li', { class: 'checklist-note' }, [...content, ...(links ? [links] : [])]);
  return element('li', { class: 'checklist-note', 'data-note': label[1] === 'Unity' ? 'unity' : 'note' }, [
    element('span', { class: 'checklist-note__label' }, [text(label[1]), element('span', { class: 'sr-only' }, [text(':')])]),
    text(` ${first.value.slice(label[0].length)}`),
    ...rest,
    ...(links ? [links] : []),
  ]);
}

// `[input] A1. <code>Required</code> Rule. [1]` plus an optional nested list of notes.
function readItem(item) {
  if (!isElement(item, 'li') || !classNames(item).includes('task-list-item')) return null;
  const [input, ...rest] = item.children;
  if (!isElement(input, 'input')) return null;
  const tagIndex = rest.findIndex((child) => child.type === 'element');
  if (tagIndex < 0) return null;
  const id = itemId.exec(rest.slice(0, tagIndex).map((child) => child.value ?? '').join(''))?.[1];
  const tag = rest[tagIndex];
  const word = isElement(tag, 'code') && tag.children.length === 1 ? tag.children[0].value : null;
  if (!id || !tagKinds[word]) return null;
  const after = rest.slice(tagIndex + 1);
  const nestedIndex = after.findIndex((child) => isElement(child, 'ul', 'ol'));
  return {
    input,
    id,
    word,
    inline: nestedIndex < 0 ? after : after.slice(0, nestedIndex),
    nested: nestedIndex < 0 ? null : after[nestedIndex],
  };
}

function checklistItem(parts, page) {
  const { input, id, word, inline, nested } = parts;
  const inputId = `checklist-item-${id}`;
  const { content, links } = splitReferences(trimInline(inline), page);
  const body = [element('label', { class: 'checklist-item__line', for: inputId }, [tagBadge(word), text(' '), ...content])];
  if (links) body.push(links);
  if (nested) {
    const notes = nested.children.filter((child) => isElement(child, 'li')).map((child) => note(child, page));
    body.push(element('ul', { class: 'checklist-notes' }, notes));
  }
  return element('li', { class: 'task-list-item checklist-item', 'data-item': id, 'data-tag': tagKinds[word] }, [
    { ...input, properties: { ...input.properties, id: inputId } },
    element('label', { class: 'checklist-item__id', for: inputId }, [text(id), element('span', { class: 'sr-only' }, [text('.')])]),
    element('div', { class: 'checklist-item__body' }, body),
  ]);
}

// `A. Build (If used)` -> letter badge, a hidden `.`, the title and an `If used` mark. The heading
// text, and so its id and table of contents entry, stays `A. Build (If used)`.
function sectionHeading(heading, title) {
  const match = sectionTitle.exec(title);
  if (!match || heading.children.some((child) => child.type !== 'text')) return null;
  const [, letter, space, name, markSpace, mark] = match;
  const children = [
    element('span', { class: 'checklist-letter' }, [text(letter)]),
    element('span', { class: 'sr-only' }, [text('.')]),
    text(space + name),
  ];
  if (mark) {
    children.push(
      text(markSpace),
      element('span', { class: 'checklist-mark' }, [
        element('span', { class: 'sr-only' }, [text('(')]),
        text(mark),
        element('span', { class: 'sr-only' }, [text(')')]),
      ]),
    );
  }
  return { ...heading, children };
}

// One disabled button per tag in use; ChecklistProgress enables them and filters the items.
function tagFilter(page) {
  const button = (filter, pressed, children) =>
    element('button', { type: 'button', class: 'checklist-filter__button', 'data-filter': filter, 'aria-pressed': pressed, disabled: true }, children);
  const count = (value) => element('span', { class: 'checklist-filter__count' }, [text(String(value))]);
  const total = kindOrder.reduce((sum, kind) => sum + page.counts[kind].count, 0);
  return element('div', { class: 'checklist-filter not-content', role: 'group', 'aria-label': page.strings.filter }, [
    button('all', 'true', [text(page.strings.all), count(total)]),
    ...kindOrder
      .filter((kind) => page.counts[kind].count > 0)
      .map((kind) => button(kind, 'false', [tagBadge(page.counts[kind].word), count(page.counts[kind].count)])),
  ]);
}

// Replaces every `<code>Required</code>` below the node with its badge (the legend table of the hub).
function badgeTagCodes(node, ctx) {
  for (const child of node.children ?? []) {
    if (isElement(child, 'code') && child.children.length === 1 && tagKinds[child.children[0].value]) {
      ctx.replaceNode(child, tagBadge(child.children[0].value));
    } else {
      badgeTagCodes(child, ctx);
    }
  }
}

function isChecklistFile(fileURL) {
  return /\/checklists\//.test(String(fileURL ?? '').replace(/\\/g, '/'));
}

const plugin = {
  name: 'checklist-markup',
  before(root, ctx) {
    if (!isChecklistFile(ctx.fileURL)) return;
    const blocks = root.children.filter((child) => child.type === 'element');
    const lists = blocks.filter((block) => isElement(block, 'ul'));
    const items = new Map();
    for (const list of lists) {
      for (const child of list.children) {
        const parts = readItem(child);
        if (parts) items.set(child, parts);
      }
    }

    // The legend of the hub page shows the same badges as the items.
    if (items.size === 0) {
      for (const block of blocks) if (isElement(block, 'table')) badgeTagCodes(block, ctx);
      return;
    }

    const words = [...items.values()].map((parts) => parts.word);
    const sourceList = isElement(blocks.at(-1), 'ol') ? blocks.at(-1) : null;
    const sourceEntries = sourceList ? sourceList.children.filter((child) => isElement(child, 'li')) : [];
    const page = {
      strings: words.some((word) => russianTags.has(word)) ? strings.ru : strings.en,
      counts: Object.fromEntries(
        kindOrder.map((kind) => {
          const ofKind = words.filter((word) => tagKinds[word] === kind);
          return [kind, { count: ofKind.length, word: ofKind[0] }];
        }),
      ),
      sources: new Map(sourceEntries.map((entry, index) => [String(index + 1), ctx.textContent(entry).trim()])),
    };

    let filterPlaced = false;
    for (const block of blocks) {
      if (isElement(block, 'h3')) {
        const heading = sectionHeading(block, ctx.textContent(block).trim());
        if (heading) ctx.replaceNode(block, heading);
      } else if (isElement(block, 'p') && !filterPlaced && checkedLine.test(ctx.textContent(block).trim())) {
        filterPlaced = true;
        ctx.replaceNode(block, [{ ...block, properties: { ...block.properties, class: 'checklist-meta' } }, tagFilter(page)]);
      } else if (block === sourceList) {
        sourceEntries.forEach((entry, index) => ctx.setProperty(entry, 'id', `source-${index + 1}`));
        ctx.setProperty(block, 'class', 'checklist-sources');
      } else if (isElement(block, 'ul')) {
        for (const child of block.children) {
          if (items.has(child)) {
            ctx.replaceNode(child, checklistItem(items.get(child), page));
          } else if (isElement(child, 'li')) {
            const { content, links } = splitReferences(trimInline(child.children), page);
            if (links) ctx.replaceNode(child, { ...child, children: [...content, links] });
          }
        }
      }
    }
  },
};

export default plugin;
