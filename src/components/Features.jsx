import { ShieldCheck, BarChart3, Clock, Link as LinkIcon, Users, Mail } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Secure & Reliable',
    description: 'All links are protected with industry-standard security. Your data stays safe with JWT authentication and encrypted storage.',
  },
  {
    icon: BarChart3,
    title: 'Real-time Analytics',
    description: 'Track clicks, geographic locations, referrers, and devices in real time. Know exactly how your audience engages.',
  },
  {
    icon: Clock,
    title: 'Fast Redirects',
    description: 'Lightning-fast link redirection powered by a global edge network. No waiting, no downtime.',
  },
  {
    icon: LinkIcon,
    title: 'Custom Short Codes',
    description: 'Create memorable custom aliases for your links. Perfect for branding and social media sharing.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Invite team members, organize links into workspaces, and manage permissions together.',
  },
  {
    icon: Mail,
    title: 'Email Verification',
    description: 'Secure account verification and password reset flows to keep your links and data protected.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Everything you need</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Powerful features to help you shorten, track, and grow your links.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow group">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
