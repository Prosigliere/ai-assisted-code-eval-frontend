import { type LucideProps } from 'lucide-react';
import {
  Plus,
  X,
  ArrowLeft,
  ChevronRight,
  Users,
  GitBranch,
  Monitor,
  Book,
  ExternalLink,
  File,
  Upload,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  RefreshCw,
  Download,
  Search,
  Filter,
  Check,
  Copy,
  Clock,
  LogOut,
  Sun,
  Moon,
} from 'lucide-react';

const iconMap = {
  plus: Plus,
  x: X,
  'arrow-left': ArrowLeft,
  'chevron-right': ChevronRight,
  users: Users,
  github: GitBranch,
  monitor: Monitor,
  book: Book,
  external: ExternalLink,
  file: File,
  upload: Upload,
  dots: MoreHorizontal,
  eye: Eye,
  pencil: Pencil,
  trash: Trash2,
  refresh: RefreshCw,
  download: Download,
  search: Search,
  filter: Filter,
  check: Check,
  copy: Copy,
  clock: Clock,
  'log-out': LogOut,
  sun: Sun,
  moon: Moon,
} as const;

export type IconName = keyof typeof iconMap;

interface IconProps extends Omit<LucideProps, 'ref'> {
  name: IconName;
}

function Icon({ name, strokeWidth = 1.75, ...props }: IconProps) {
  const LucideIcon = iconMap[name];
  // Decorative unless the caller gave it an accessible name.
  const labelled =
    props['aria-label'] != null || props['aria-labelledby'] != null;
  return (
    <LucideIcon
      strokeWidth={strokeWidth}
      focusable={false}
      {...props}
      aria-hidden={labelled ? undefined : true}
    />
  );
}

export { Icon, iconMap };
