export function Metrics() {
  const stats = [
    { label: 'Channels per account', value: '∞' },
    { label: 'Deal stages tracked', value: '4' },
    { label: 'Missed deadlines', value: '0' },
    { label: 'Free to use', value: '100%' },
  ];

  return (
    <div className="bg-luxury-black border-y border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="text-4xl md:text-5xl font-serif font-black text-gold mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="text-xs font-bold text-white/40 uppercase tracking-widest leading-relaxed">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
