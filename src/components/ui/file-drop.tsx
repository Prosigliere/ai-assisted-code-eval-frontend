import { useCallback, useRef, useState } from 'react';
import { Icon } from '@/components/ui/icon';
import { cn } from '@/lib/utils';

function FileDrop({
  accept,
  onFile,
  value,
  className,
}: {
  accept?: string;
  onFile: (f: File | null) => void;
  value?: File | null;
  className?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) onFile(file);
    },
    [onFile],
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) onFile(file);
    },
    [onFile],
  );

  const handleClear = useCallback(() => {
    if (inputRef.current) inputRef.current.value = '';
    onFile(null);
  }, [onFile]);

  // Drag-and-drop is a pointer-only enhancement; keyboard users get a real
  // <button>. The container is button-like ONLY while empty (no nested
  // controls); once a file is selected it becomes a plain region holding a
  // real "Remove" button, so we never nest interactive elements.
  const dropHandlers = {
    onDragOver: (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(true);
    },
    onDragLeave: () => setDragOver(false),
    onDrop: handleDrop,
  };

  const containerClass = cn(
    'relative flex min-h-20 items-center justify-center rounded-lg border-2 border-dashed border-border transition-colors',
    dragOver && 'border-primary-500 bg-primary-50',
    !value &&
      'cursor-pointer hover:border-fg-faint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
    className,
  );

  const hiddenInput = (
    <input
      ref={inputRef}
      type="file"
      accept={accept}
      onChange={handleChange}
      aria-hidden="true"
      tabIndex={-1}
      className="hidden"
    />
  );

  if (value) {
    return (
      <div className={containerClass} {...dropHandlers}>
        {hiddenInput}
        <div className="flex items-center gap-2 px-4 py-3 text-sm text-fg-muted">
          <Icon name="check" className="size-4 text-status-complete-fg" />
          <span className="truncate">{value.name}</span>
          <button
            type="button"
            aria-label="Remove file"
            onClick={handleClear}
            className="ml-1 rounded p-0.5 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Icon name="x" className="size-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Upload a file: drag and drop, or activate to browse"
      className={containerClass}
      {...dropHandlers}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
    >
      {hiddenInput}
      <div className="flex flex-col items-center gap-1 px-4 py-3 text-center text-sm text-fg-faint">
        <Icon name="upload" className="size-5" />
        <span>
          Drop file here or{' '}
          <span className="text-primary-600 underline">browse</span>
        </span>
      </div>
    </div>
  );
}

export { FileDrop };
