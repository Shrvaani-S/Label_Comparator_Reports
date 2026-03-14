import { useTheme } from '../contexts/ThemeContext';

interface BadgeProps {
  type: 'Added' | 'Deleted' | 'Modified' | 'Repositioned';
}

export function Badge({ type }: BadgeProps) {
  const { theme } = useTheme();
  
  const colorMap = {
    Added: theme.statusColors.added,
    Deleted: theme.statusColors.deleted,
    Modified: theme.statusColors.modified,
    Repositioned: theme.statusColors.repositioned,
  };

  const color = colorMap[type];

  return (
    <span
      className="inline-block w-32 py-1 text-xs uppercase tracking-wide border text-center"
      style={{ backgroundColor: `${color}15`, color: color, borderColor: `${color}60` }}
    >
      {type}
    </span>
  );
}