import { useState } from 'react';
import { Badge } from './Badge';
import { useTheme } from '../contexts/ThemeContext';

export function DiscrepancyDetails() {
  const { theme } = useTheme();
  const [openSections, setOpenSections] = useState<Set<string>>(new Set());

  const toggleSection = (title: string) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(title)) {
        next.delete(title);
      } else {
        next.add(title);
      }
      return next;
    });
  };

  const categories = [
    {
      title: 'TEXT',
      color: theme.statusColors.modified,
      items: [
        { changeType: 'Modified', value: 'REF number updated: MX-8845-02 → MX-8845-02-R' },
        { changeType: 'Added', value: 'CAUTION: Read instructions before use' },
        { changeType: 'Deleted', value: 'Distributed by MedSupply Corp.' },
        { changeType: 'Modified', value: 'Font size increased for sterility statement (8pt → 9pt)' },
      ],
    },
    {
      title: 'SYMBOLS',
      color: theme.statusColors.repositioned,
      items: [
        { changeType: 'Repositioned', value: 'Medical symbol moved from (25mm, 8mm) to (25mm, 12mm)' },
      ],
    },
    {
      title: 'BARCODE',
      color: theme.statusColors.modified,
      items: [
        { changeType: 'Modified', value: 'Barcode data updated to reflect new REF number' },
      ],
    },
    {
      title: 'IMAGE',
      color: theme.statusColors.added,
      items: [
        { changeType: 'Added', value: 'Warning icon added next to caution text' },
      ],
    },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-sm uppercase tracking-wide font-bold text-gray-700">
        Discrepancy Details
      </h3>

      {categories.map((category) => {
        const isOpen = openSections.has(category.title);
        return (
          <div key={category.title} className="bg-white border border-gray-300">
            <button
              onClick={() => toggleSection(category.title)}
              className="w-full border-l-4 px-4 py-3 bg-gray-50 flex items-center justify-between hover:bg-gray-100 transition-colors"
              style={{ borderLeftColor: category.color }}
            >
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-wide text-gray-700 font-bold">
                  {category.title}
                </span>
                <span
                  className="text-xs px-2 py-0.5"
                  style={{ backgroundColor: `${category.color}20`, color: category.color }}
                >
                  {category.items.length}
                </span>
              </div>
              <svg
                className={`w-5 h-5 text-gray-500 transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="square" strokeLinejoin="bevel" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {isOpen && (
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-gray-300 bg-gray-100">
                    <th className="px-4 py-2 text-left text-[10px] uppercase tracking-wide text-gray-700 font-bold border-r border-gray-200 w-36">
                      Change Type
                    </th>
                    <th className="px-4 py-2 text-left text-[10px] uppercase tracking-wide text-gray-700 font-bold">
                      Value
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {category.items.map((item, index) => (
                    <tr key={index} className="border-b border-gray-200 last:border-0">
                      <td className="px-4 py-2 border-r border-gray-200">
                        <Badge type={item.changeType as any} />
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-700">
                        {item.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        );
      })}
    </div>
  );
}
