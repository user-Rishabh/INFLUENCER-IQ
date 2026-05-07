export function HowItWorks() {
  const steps = [
    { title: 'Sign in & add channels', desc: 'Connect your YouTube, Instagram, and Twitter profiles in seconds.' },
    { title: 'Log your brand deals', desc: 'Add deliverables, amounts, and deadlines for every collaboration.' },
    { title: 'Track every stage', desc: 'Move deals through our kanban pipeline as you complete tasks.' },
    { title: 'Count your earnings', desc: 'Watch your income grow with real-time financial reporting.' },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-serif font-black text-white mb-6 italic">Four steps to organization.</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              <div className="text-8xl font-serif font-black text-white/5 absolute -top-12 -left-4 group-hover:text-gold/5 transition-colors">
                {i + 1}
              </div>
              <div className="relative pt-8">
                <div className="text-4xl font-serif font-black text-gold mb-6">{i + 1}.</div>
                <h3 className="text-xl font-bold text-white mb-4 leading-snug">{step.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
