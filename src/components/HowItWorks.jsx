export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Paste your link',
      description: 'Copy any long URL and paste it into our shortener. We\'ll generate a short, memorable code for you.',
    },
    {
      number: '02',
      title: 'Customize (optional)',
      description: 'Choose a custom alias or keep the auto-generated one. Add a title to organize your links.',
    },
    {
      number: '03',
      title: 'Share & track',
      description: 'Share your short link anywhere. Monitor clicks, locations, and referrers in your dashboard.',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How it works</h2>
          <p className="text-gray-600 max-w-xl mx-auto">Shorten links in just three simple steps.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-start justify-between">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center gap-4 w-full md:w-1/3 relative">
              {/* Connector line */}
              {idx < steps.length - 1 && (
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-1 h-12 bg-gray-200 md:hidden"></div>
              )}

              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4 shadow-lg shadow-blue-500/30">
                {step.number}
              </div>

              <h3 className="text-xl font-bold text-gray-900 text-center">{step.title}</h3>
              <p className="text-gray-600 text-center leading-relaxed max-w-xs">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Mobile connector lines */}
        <div className="md:hidden mt-8 flex flex-col gap-4">
          {steps.map((_, idx) => (
            <div key={idx} className="w-px h-8 bg-gray-200 mx-auto"></div>
          ))}
        </div>
      </div>
    </section>
  );
}
