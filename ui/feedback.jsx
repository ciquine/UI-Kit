import { useEffect, useId, useRef } from 'react';
import { Button } from './controls.jsx';

export function Dialog({ open, title, onDismiss, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function handleCancel(event) {
    event.preventDefault();
    onDismiss();
  }

  return (
    <dialog ref={dialogRef} aria-labelledby={titleId} onCancel={handleCancel} className="list-dialog">
      <header>
        <h2 id={titleId}>{title}</h2>
        <Button tone="secondary" size="small" aria-label="Закрыть окно" onClick={onDismiss}>×</Button>
      </header>
      {children}
    </dialog>
  );
}

export function Pagination({ page, pageCount, onPageChange }) {
  if (pageCount < 2) return null;

  return (
    <nav aria-label="Пагинация" className="list-pagination">
      <Button tone="secondary" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>Назад</Button>
      <span aria-live="polite"><strong>{page}</strong> из {pageCount}</span>
      <Button tone="secondary" disabled={page >= pageCount} onClick={() => onPageChange(page + 1)}>Далее</Button>
    </nav>
  );
}
