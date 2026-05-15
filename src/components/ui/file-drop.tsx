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
  onFile: (f: File) => void;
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
    onFile(null as unknown as File);
  }, [onFile]);

  return (
    <div
      className={cn(
        'relative flex min-h-[80px] cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-border transition-colors',
        dragOver && 'border-primary-500 bg-primary-50',
        !value && 'hover:border-fg-faint',
        className,
      )}
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />
      {value ? (
        <div className="flex items-center gap-2 px-4 py-3 text-sm text-fg-muted">
          <Icon name="check" className="size-4 text-status-complete-fg" />
          <span className="truncate">{value.name}</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleClear();
            }}
            className="ml-1 rounded p-0.5 hover:bg-muted"
          >
            <Icon name="x" className="size-3.5" />
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-1 px-4 py-3 text-center text-sm text-fg-faint">
          <Icon name="upload" className="size-5" />
          <span>
            Drop file here or{' '}
            <span className="text-primary-600 underline">browse</span>
          </span>
        </div>
      )}
    </div>
  );
}

export { FileDrop };
