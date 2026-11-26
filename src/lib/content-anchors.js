import { defaultSchema } from 'rehype-sanitize';

function walk(node, visit) {
  if (node.type === 'element') visit(node);
  for (const child of node.children || []) walk(child, visit);
}

// Keep the sanitizer's clobber protection and point local links to its IDs.
export function rehypeContentAnchors() {
  return (tree) => {
    const ids = new Set();
    const prefix = defaultSchema.clobberPrefix;

    walk(tree, ({ properties }) => {
      if (typeof properties.id === 'string') ids.add(properties.id);
      if (typeof properties.name === 'string') ids.add(properties.name);
    });

    walk(tree, ({ tagName, properties }) => {
      const { href } = properties;
      if (tagName !== 'a' || typeof href !== 'string' || !href.startsWith('#') || href.length === 1) return;

      let fragment = href.slice(1);
      try {
        fragment = decodeURIComponent(fragment);
      } catch {
        return;
      }
      const target = prefix + fragment;
      if (ids.has(target) && !ids.has(fragment)) {
        properties.href = '#' + encodeURIComponent(target);
      }
    });
  };
}
