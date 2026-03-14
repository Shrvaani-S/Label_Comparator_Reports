import { useTheme } from '../contexts/ThemeContext';

interface LabelComparisonProps {
  show?: 'both' | 'master';
}

export function LabelComparison({ show = 'both' }: LabelComparisonProps) {
  const { theme } = useTheme();

  return (
    <div className={show === 'both' ? 'grid grid-cols-2 gap-6' : 'grid grid-cols-1'}>
      {/* Existing Label */}
      {show === 'both' && <div className="bg-white border border-gray-300">
        <div className="bg-gray-100 border-b border-gray-300 px-4 py-2">
          <div className="text-[10px] uppercase tracking-wide text-gray-500 font-bold">
            Existing Label (Rev C)
          </div>
        </div>
        <div className="p-8 relative">
          <div className="border-2 border-gray-800 p-6 space-y-3">
            <div className="text-lg font-bold">SurgiClip Hemostatic Clip</div>
            
            {/* REF row - Modified */}
            <div className="relative">
              <div 
                className="absolute inset-0 border-2 border-dashed pointer-events-none" 
                style={{ borderColor: theme.statusColors.modified, backgroundColor: `${theme.statusColors.modified}10` }}
              />
              <div className="text-sm">REF: MX-8845-02</div>
            </div>
            
            <div className="text-sm">LOT: 20260215A</div>
            
            {/* Barcode */}
            <div className="flex gap-[2px] h-12 my-2">
              {Array.from({ length: 40 }).map((_, i) => (
                <div 
                  key={i} 
                  className="w-1 bg-black" 
                  style={{ height: i % 3 === 0 ? '100%' : '80%' }}
                />
              ))}
            </div>
            
            <div className="text-xs">STERILE R • Single use only</div>
            
            {/* Distributor line - Deleted */}
            <div className="relative">
              <div 
                className="absolute inset-0 border-2 border-dashed pointer-events-none" 
                style={{ borderColor: theme.statusColors.deleted, backgroundColor: `${theme.statusColors.deleted}10` }}
              />
              <div className="text-xs">Distributed by MedSupply Corp.</div>
            </div>
            
            <div className="text-xs mt-4">
              Novintix Medical Systems<br />
              1247 Innovation Drive<br />
              Boston, MA 02115, USA
            </div>
            
            {/* Repositioned symbol */}
            <div className="absolute top-8 right-8">
              <div className="relative">
                <div 
                  className="absolute inset-0 border-2 border-dashed -m-1" 
                  style={{ borderColor: theme.statusColors.repositioned, backgroundColor: `${theme.statusColors.repositioned}10` }}
                />
                <div className="text-2xl">⚕</div>
              </div>
            </div>
          </div>
        </div>
      </div>}

      {/* Master Label */}
      <div className="bg-white border border-gray-300">
        <div className="bg-gray-100 border-b border-gray-300 px-4 py-2">
          <div className="text-[10px] uppercase tracking-wide text-gray-500 font-bold">
            Master Label (Rev D)
          </div>
        </div>
        <div className="p-8 relative">
          <div className="border-2 border-gray-800 p-6 space-y-3">
            <div className="text-lg font-bold">SurgiClip Hemostatic Clip</div>
            
            {/* REF row - Modified */}
            <div className="relative">
              <div 
                className="absolute inset-0 border-2 border-dashed pointer-events-none" 
                style={{ borderColor: theme.statusColors.modified, backgroundColor: `${theme.statusColors.modified}10` }}
              />
              <div className="text-sm">REF: MX-8845-02-R</div>
            </div>
            
            <div className="text-sm">LOT: 20260215A</div>
            
            {/* Barcode */}
            <div className="flex gap-[2px] h-12 my-2">
              {Array.from({ length: 40 }).map((_, i) => (
                <div 
                  key={i} 
                  className="w-1 bg-black" 
                  style={{ height: i % 3 === 0 ? '100%' : '80%' }}
                />
              ))}
            </div>
            
            <div className="text-xs">STERILE R • Single use only</div>
            
            {/* Added caution text */}
            <div className="relative">
              <div 
                className="absolute inset-0 border-2 border-dashed pointer-events-none" 
                style={{ borderColor: theme.statusColors.added, backgroundColor: `${theme.statusColors.added}10` }}
              />
              <div className="text-xs font-bold">⚠ CAUTION: Read instructions before use</div>
            </div>
            
            <div className="text-xs mt-4">
              Novintix Medical Systems<br />
              1247 Innovation Drive<br />
              Boston, MA 02115, USA
            </div>
            
            {/* Repositioned symbol */}
            <div className="absolute top-12 right-12">
              <div className="relative">
                <div 
                  className="absolute inset-0 border-2 border-dashed -m-1" 
                  style={{ borderColor: theme.statusColors.repositioned, backgroundColor: `${theme.statusColors.repositioned}10` }}
                />
                <div className="text-2xl">⚕</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}