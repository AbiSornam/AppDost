import React from 'react'

const projects = [
  {title: 'BEU Mate', desc: 'AI-Powered Educational Platform', tag: 'Featured'},
  {title: 'Devskillquest', desc: 'Interactive Learning Platform', tag: 'Featured'},
  {title: 'The Weddings Chapter', desc: 'Wedding Planning Portal', tag: 'Featured'}
]

export default function Projects(){
  return (
    <section id="projects" className="py-12 reveal">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-semibold">Featured Projects</h3>
        <p className="mt-2 text-gray-600 dark:text-gray-300">Selected case studies showcasing design and engineering craft.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <div key={p.title} className="rounded-xl overflow-hidden shadow-lg bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 p-6 border border-gray-100 dark:border-gray-800">
            <div className="text-xs text-indigo-600 font-medium">{p.tag}</div>
            <div className="mt-3 font-semibold text-xl">{p.title}</div>
            <p className="mt-2 text-gray-600 dark:text-gray-300">{p.desc}</p>
            <div className="mt-4 flex gap-3">
              <a className="text-sm text-indigo-600">View Case Study</a>
              <a className="text-sm text-gray-500">Live Demo</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
