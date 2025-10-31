import React from 'react'

const services = [
  {title: 'Web Development', desc: 'Responsive, scalable web apps, e-commerce and PWAs.'},
  {title: 'Mobile Apps (Android)', desc: 'Native & hybrid Android apps, Play Store deployment.'},
  {title: 'UI/UX Development', desc: 'User research, wireframes and polished interfaces.'},
  {title: 'CRM Software', desc: 'Custom CRM solutions, integrations and training.'},
  {title: 'Cloud Solutions', desc: 'AWS/Azure/GCP migration, infra & performance tuning.'},
  {title: 'Cybersecurity', desc: 'Security audits, pen testing and compliance.'}
]

export default function Services(){
  return (
    <section id="services" className="py-12 reveal">
      <div className="text-center mb-8">
        <div className="text-indigo-600 font-semibold uppercase">What we do</div>
        <h2 className="text-3xl md:text-4xl font-bold mt-2">Services crafted for growth</h2>
        <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">From idea to delivery — tailored services that scale with your business.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <div key={s.title} className="p-6 rounded-xl bg-white dark:bg-gray-900 shadow-md border border-gray-100 dark:border-gray-800 hover:scale-[1.02] transition">
            <div className="text-indigo-500 font-semibold">{s.title}</div>
            <div className="mt-3 text-gray-600 dark:text-gray-300">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
