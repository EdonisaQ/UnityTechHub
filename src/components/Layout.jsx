import {} from 'react'
import Navbar from "./Navbar"
import Footer from "./Footer"

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[#0b1a3a] text-gray-200 flex flex-col">
      <Navbar />
      <main className="flex-grow mx-auto max-w-6xl px-4 py-10">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default Layout
