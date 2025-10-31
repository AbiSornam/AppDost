import React from 'react'

const items = [
  {title: 'DeepFake Detection', desc: 'Open research to detect manipulated media.'},
  {title: 'NooBot', desc: 'Intelligent Python automation bot.'},
  {title: 'EduTools', desc: 'Reusable components for educational platforms.'},
  {title: 'DialogFlow Chatbot', desc: 'Conversational AI Assistant integrations.'}
]

export default function OpenSource(){
  return (
    <section id="opensource" className="py-12 reveal">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-semibold">Open Source & Innovation</h3>
        <p className="mt-2 text-gray-600 dark:text-gray-300">We contribute to the community and publish tools from research and experimentation.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {items.map(i => (
          <div key={i.title} className="p-4 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm">
            <div className="font-semibold">{i.title}</div>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{i.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
