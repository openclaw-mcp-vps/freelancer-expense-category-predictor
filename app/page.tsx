export default function Home() {
  const faqs = [
    {
      q: 'How does AI expense categorization work?',
      a: 'You upload or enter your expenses and our AI analyzes each one, matching it to IRS tax categories and flagging potential deductions automatically.'
    },
    {
      q: 'What expense types are supported?',
      a: 'All common freelancer expenses: software subscriptions, home office, travel, meals, equipment, professional services, and more.'
    },
    {
      q: 'Is my financial data secure?',
      a: 'Yes. All data is encrypted in transit and at rest. We never sell your data and you can delete your account at any time.'
    }
  ]

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          AI-Powered Tax Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Guessing Your{' '}
          <span className="text-[#58a6ff]">Tax Categories</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          TaxCat AI instantly predicts the right IRS tax category for every freelancer expense and surfaces deduction opportunities you might be missing.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Saving on Taxes — $24/mo
        </a>
        <p className="text-xs text-[#6e7681] mt-3">Cancel anytime. No contracts.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: '🧾', title: 'Instant Categorization', desc: 'AI maps every expense to the correct IRS schedule in seconds.' },
          { icon: '💡', title: 'Deduction Insights', desc: 'Spot missed write-offs based on your spending patterns.' },
          { icon: '📊', title: 'Tax-Ready Reports', desc: 'Export clean summaries your accountant will love.' }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$24</div>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited expense categorization',
              'AI deduction recommendations',
              'CSV & PDF export',
              'Priority email support',
              'New features as they ship'
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#6e7681] border-t border-[#21262d] pt-8">
        © {new Date().getFullYear()} TaxCat AI. Built for freelancers.
      </footer>
    </main>
  )
}
