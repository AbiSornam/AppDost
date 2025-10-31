import React from 'react'

export default function Contact(){
  return (
    <section id="contact" className="py-12 reveal">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-semibold">Get in touch</h3>
        <p className="mt-2 text-gray-600 dark:text-gray-300">Whether you have an idea or need help scaling — let’s talk.</p>
      </div>

      <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm">
          <div className="font-semibold">Contact</div>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Email: hello@appdost.com</p>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">Phone: +1 (555) 123-4567</p>
          <p className="mt-4 text-sm text-gray-500">Address: Remote-first • Offices on demand</p>
        </div>

        <form className="p-6 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm">
          <label className="block text-sm">Name</label>
          <input className="mt-1 w-full p-2 rounded bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700" />
          <label className="block text-sm mt-3">Email</label>
          <input className="mt-1 w-full p-2 rounded bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700" />
          <label className="block text-sm mt-3">Message</label>
          <textarea className="mt-1 w-full p-2 rounded bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700" rows="4" />
          <button className="mt-4 inline-block px-4 py-2 bg-indigo-600 text-white rounded">Send Message</button>
        </form>
      </div>
    </section>
  )
}
