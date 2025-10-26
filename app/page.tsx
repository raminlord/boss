// app/page.tsx
export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      {/* Hero Section */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            I build high-value web applications for serious founders
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Not just websites, but revenue engines.
          </p>
          <div className="inline-flex flex-wrap justify-center gap-3 text-lg bg-gray-800 px-6 py-4 rounded-lg">
            <span className="bg-blue-500 px-3 py-1 rounded">Laravel</span>
            <span className="bg-blue-500 px-3 py-1 rounded">React</span>
            <span className="bg-blue-500 px-3 py-1 rounded">Node.js</span>
            <span className="bg-green-500 px-3 py-1 rounded">Stripe Integration</span>
            <span className="bg-yellow-500 px-3 py-1 rounded text-gray-900">100% Prepaid Projects</span>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20 px-4 max-w-6xl mx-auto bg-gray-800/30">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Proven Results</h2>
          <p className="text-gray-400 text-xl">Real projects, measurable outcomes</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Case Study 1 */}
          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700">
            <h3 className="text-2xl font-bold mb-4 text-blue-400">E-commerce Platform</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-300">Client</h4>
                <p>Premium skincare brand</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-300">Problem</h4>
                <p>Manual order processing costing 20+ hours weekly with 15% cart abandonment</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-300">Solution</h4>
                <p className="text-sm">Laravel backend + React frontend with Stripe subscription flows and automated fulfillment</p>
              </div>
              <div className="bg-green-900/30 p-4 rounded border border-green-800">
                <h4 className="font-semibold text-green-400">Result</h4>
                <p className="text-lg font-bold">$5k/mo additional revenue with 12 hrs/week saved</p>
              </div>
            </div>
          </div>

          {/* Case Study 2 */}
          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700">
            <h3 className="text-2xl font-bold mb-4 text-purple-400">SaaS Application</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-300">Client</h4>
                <p>Marketing agency</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-300">Problem</h4>
                <p>No centralized platform for client reporting, leading to inconsistent deliverables</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-300">Solution</h4>
                <p className="text-sm">Next.js dashboard with Node.js API and automated PDF report generation</p>
              </div>
              <div className="bg-green-900/30 p-4 rounded border border-green-800">
                <h4 className="font-semibold text-green-400">Result</h4>
                <p className="text-lg font-bold">40% faster reporting, 3 new enterprise clients</p>
              </div>
            </div>
          </div>

          {/* Case Study 3 */}
          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700">
            <h3 className="text-2xl font-bold mb-4 text-cyan-400">API Integration Platform</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-300">Client</h4>
                <p>Logistics startup</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-300">Problem</h4>
                <p>Manual data entry between shipping carriers causing errors and delays</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-300">Solution</h4>
                <p className="text-sm">Custom Laravel API integration with FedEx, UPS, and DHL systems</p>
              </div>
              <div className="bg-green-900/30 p-4 rounded border border-green-800">
                <h4 className="font-semibold text-green-400">Result</h4>
                <p className="text-lg font-bold">99.8% accuracy rate, 8 hours daily saved</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Specialized Services</h2>
          <p className="text-gray-400 text-xl">Focused expertise for maximum impact</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 text-center">
            <h3 className="text-xl font-bold mb-3 text-blue-400">Custom Web Apps</h3>
            <p className="text-gray-300">Tailored solutions for complex business workflows</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 text-center">
            <h3 className="text-xl font-bold mb-3 text-purple-400">SaaS Development</h3>
            <p className="text-gray-300">Scalable subscription platforms with multi-tenant architecture</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 text-center">
            <h3 className="text-xl font-bold mb-3 text-cyan-400">API Integrations</h3>
            <p className="text-gray-300">Seamless connectivity between your business systems</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 text-center">
            <h3 className="text-xl font-bold mb-3 text-green-400">Payment Systems</h3>
            <p className="text-gray-300">Stripe, PayPal, and custom payment processing solutions</p>
          </div>
        </div>

        <div className="text-center">
          <div className="inline-block bg-yellow-500 text-gray-900 px-6 py-3 rounded-lg font-bold text-lg">
            Minimum project size: $2,500
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 max-w-4xl mx-auto bg-gray-800/30 rounded-2xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Ready to Build?</h2>
          <p className="text-gray-400 text-xl">Let&apos;s discuss your project requirements</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <div className="text-center p-6 bg-gray-800 rounded-lg border border-gray-700">
            <h3 className="text-2xl font-bold mb-4 text-blue-400">Telegram</h3>
            <a 
              href="https://t.me/raminlord" 
              className="text-xl font-semibold hover:text-blue-300 transition-colors"
            >
              @raminlord
            </a>
          </div>
          <div className="text-center p-6 bg-gray-800 rounded-lg border border-gray-700">
            <h3 className="text-2xl font-bold mb-4 text-green-400">Email</h3>
            <a 
              href="mailto:ramin@ramindev.digital" 
              className="text-xl font-semibold hover:text-green-300 transition-colors"
            >
              raminkhoie@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-800 mt-20">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-4">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Lord Ramin
            </h2>
            <p className="text-gray-400">ramindev.digital</p>
          </div>
          <div className="bg-red-900/30 border border-red-800 inline-block px-6 py-3 rounded-lg max-w-2xl">
            <p className="text-red-200 font-semibold">
              All projects require 50% upfront. I don&apos;t work with Iranian clients. No exceptions.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}