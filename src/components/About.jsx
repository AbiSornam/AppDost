import React from 'react'

export default function About(){
  return (
    <section id="about" className="py-12 reveal">
      <div className="md:flex md:items-center md:gap-10">
        <div className="md:w-1/2">
          <h3 className="text-2xl font-semibold">About AppDost</h3>
          <p className="mt-4 text-gray-600 dark:text-gray-300">Founded in 2025, AppDost is a focused product studio that blends design sensibility with engineering discipline. We believe in a collaborative discovery, rapid prototyping, and a data-informed delivery process.</p>
          <ul className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
            <li>• 100% Client Satisfaction • 24/7 Support</li>
            <li>• Fast Turnaround & On-time Delivery</li>
            <li>• Secure, Scalable & User-centric Solutions</li>
          </ul>
        </div>

        <div className="md:w-1/2 mt-6 md:mt-0">
          <div className="rounded-xl overflow-hidden shadow-lg bg-gradient-to-br from-indigo-50 to-white dark:from-gray-800 dark:to-gray-700 p-6">
            <h4 className="font-semibold">Our Values</h4>
            <p className="mt-2 text-gray-600 dark:text-gray-300">Empathy, craftsmanship, and relentless customer focus — we put people first and ship software that matters.</p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 bg-white dark:bg-gray-800 rounded">Discovery & Planning</div>
              <div className="p-3 bg-white dark:bg-gray-800 rounded">Design & Prototype</div>
              <div className="p-3 bg-white dark:bg-gray-800 rounded">Development & Testing</div>
              <div className="p-3 bg-white dark:bg-gray-800 rounded">Deployment & Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
