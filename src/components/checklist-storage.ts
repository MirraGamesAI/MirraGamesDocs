/** Start of every localStorage key that holds a ticked checklist item: `<prefix><checklist>:<item id>`. */
export const storagePrefix = 'mirragames-docs:checklist:';

/** Storage name of a checklist page: its path below `checklists/`, such as `mobile` or `web/platforms/poki`. */
export function checklistKey(routeId: string): string {
  const parts = routeId.split('/');
  const index = parts.indexOf('checklists');
  return index < 0 ? (parts.at(-1) ?? routeId) : parts.slice(index + 1).join('/');
}
