import React from 'react'

export default function Footer(){
  return (
    <footer className="mt-12 border-t border-gray-200 dark:border-gray-800 bg-transparent">
      <div className="container mx-auto px-6 md:px-8 lg:px-16 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-gray-600 dark:text-gray-300">© {new Date().getFullYear()} AppDost — Built with care.</div>
        <div className="flex gap-4 text-gray-500">
          <a>Privacy</a>
          <a>Terms</a>
          <a>Contact</a>
        </div>
      </div>
    </footer>
  )
}
