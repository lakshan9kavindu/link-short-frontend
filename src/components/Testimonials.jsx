const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Marketing Manager',
    company: 'TechFlow',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    text: 'LinkShort has made our campaign tracking so much easier. The real-time analytics help us optimize our social media strategy instantly.',
    rating: 5,
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Content Creator',
    company: 'Independent',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
    text: 'I love how simple it is to create custom short links. The click tracking gives me insights I never had before.',
    rating: 5,
  },
  {
    name: 'Emily Watson',
    role: 'Founder',
    company: 'StartupX',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    text: 'The team collaboration features are perfect for our small team. We can organize all our links in one workspace.',
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What our users say</h2>
          <p className="text-gray-600 max-w-xl mx-auto">Hear from people who use LinkShort every day.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-10 h-10 rounded-full" />
                <div>
                  <div className="text-sm font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-xs text-gray-500">{testimonial.role}, {testimonial.company}</div>
                </div>
              </div>
              <div className="flex text-yellow-400 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-sm">
                    {star <= testimonial.rating ? '★' : '☆'}
                  </span>
                ))}
              </div>
              <p className="text-gray-600 italic leading-relaxed">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
