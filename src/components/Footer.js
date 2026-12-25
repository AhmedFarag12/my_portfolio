import React from 'react'

const Footer = () => (
  <footer className="on-dark bg-[#17181c] dark:bg-[#0c0d10] py-6 text-white">
    <div className="wrap flex justify-between gap-4 text-base">
      <p>© {new Date().getFullYear()} Ahmed Farag</p>
      <a href="#home" className="underline underline-offset-4">Back to top</a>
    </div>
  </footer>
)

export default Footer
