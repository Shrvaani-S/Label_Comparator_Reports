export function MetadataRow() {
  const metadata = [
    { label: 'CR/ECO Number', value: 'ECO-2026-0147' },
    { label: 'Label Part Number', value: 'LBL-MX-8845-02' },
    { 
      label: 'Label Version', 
      value: (
        <span className="flex items-center gap-2">
          Rev C <span className="text-[#f4a303]">→</span> Rev D
        </span>
      )
    },
    { label: 'Product Name', value: 'SurgiClip Hemostatic Clip' },
    { label: 'Requested By', value: 'M. Richardson, RA' },
    { label: 'Date', value: '2026-03-10' },
  ];

  return (
    <div className="bg-white border border-gray-300 grid grid-cols-6">
      {metadata.map((item, index) => (
        <div 
          key={index} 
          className={`p-4 ${index < metadata.length - 1 ? 'border-r border-gray-300' : ''}`}
        >
          <div className="text-[10px] uppercase tracking-wide text-gray-500 font-bold mb-1">
            {item.label}
          </div>
          <div className="text-sm text-gray-900">
            {item.value}
          </div>
        </div>
      ))}
    </div>
  );
}
