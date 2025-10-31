import React from 'react'

const steps = [
  {title: 'Discovery & Planning', desc: 'Understand goals, users and constraints.'},
  {title: 'Design & Prototype', desc: 'Wireframes, UI, and interactive prototypes.'},
  {title: 'Development & Testing', desc: 'Iterative builds, QA and performance tuning.'},
  {title: 'Deployment & Support', desc: 'Launch, monitoring and ongoing support.'}
]

export default function Process(){
  return (
    <section id="process" className="py-12 reveal">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-semibold">Our Process</h3>
        <p className="mt-2 text-gray-600 dark:text-gray-300">A pragmatic, transparent approach that reduces risk and delivers outcomes.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <div key={s.title} className="p-6 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm">
            <div className="text-indigo-500 font-bold">Step {i+1}</div>
            <div className="mt-2 font-semibold">{s.title}</div>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
