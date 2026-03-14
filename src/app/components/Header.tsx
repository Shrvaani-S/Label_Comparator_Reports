import { useTheme } from '../contexts/ThemeContext';
import { ThemeSwitcher } from './ThemeSwitcher';

interface HeaderProps {
  activeScenario: 'A' | 'B' | 'C';
  onScenarioChange: (scenario: 'A' | 'B' | 'C') => void;
}

export function Header({ activeScenario, onScenarioChange }: HeaderProps) {
  const { theme } = useTheme();
  const scenarios = [
    { id: 'A' as const, label: 'Existing + Master' },
    { id: 'B' as const, label: 'Supportive + Master' },
    { id: 'C' as const, label: 'Full Comparison' },
  ];

  return (
    <header className="w-full px-8 py-6" style={{ backgroundColor: theme.primary }}>
      <div className="max-w-[1600px] mx-auto flex items-start justify-between">
        <div>
          <div className="text-xs uppercase tracking-wide mb-1" style={{ color: theme.accent }}>
            Novintix · Label Comparator
          </div>
          <h1 className="text-white text-2xl">Label Comparison Report</h1>
        </div>
        <div className="text-right space-y-3">
          <div className="text-gray-400 text-xs">
            Generated: March 13, 2026 14:32 UTC
          </div>
          <div className="flex gap-2 justify-end items-center">
            {scenarios.map((scenario) => (
              <button
                key={scenario.id}
                onClick={() => onScenarioChange(scenario.id)}
                className={`px-3 py-1.5 border-2 border-white text-xs transition-colors ${
                  activeScenario === scenario.id
                    ? 'bg-white text-sm'
                    : 'bg-transparent text-white hover:bg-white/10'
                }`}
                style={activeScenario === scenario.id ? { color: theme.primary } : {}}
              >
                {scenario.label}
              </button>
            ))}
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
}