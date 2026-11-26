'use client';

export function JournalDisclosure({ children, hover = false }) {
  return <details className="journal-menu"
    onPointerEnter={(event) => {
      if (hover && event.pointerType === 'mouse') event.currentTarget.open = true;
    }}
    onPointerLeave={(event) => {
      const disclosure = event.currentTarget;
      if (hover && event.pointerType === 'mouse' && !disclosure.querySelector('ul')?.contains(document.activeElement)) {
        disclosure.open = false;
      }
    }}
    onBlur={(event) => {
      const disclosure = event.currentTarget;
      if (hover && !disclosure.contains(event.relatedTarget) && !disclosure.matches(':hover')) {
        disclosure.open = false;
      }
    }}
    onKeyDown={(event) => {
      const disclosure = event.currentTarget;
      if (event.key === 'Escape' && disclosure.open) {
        event.stopPropagation();
        disclosure.open = false;
        disclosure.querySelector('summary')?.focus();
      }
    }}>
    {children}
  </details>;
}
