const stats = [
  { label: 'Links Shortened', value: '50K+', icon: '🔗' },
  { label: 'Clicks Tracked', value: '2.1M+', icon: '📊' },
  { label: 'Active Users', value: '10K+', icon: '👥' },
  { label: 'Countries', value: '85+', icon: '🌍' },
];

export default function Stats() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted worldwide</h2>
          <p className="text-blue-100">Join thousands of creators and businesses using LinkShort.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
              <div className="text-lg text-blue-100">{stat.label}</div>
              <div className="mt-2 text-xl">{stat.icon}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
