import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div>
      <pre>
        <Link href ="/">Home</Link> <Link href ="/about">about</Link> <Link href ="/contact">contact</Link>
      </pre>
    </div>
  )
}

export default Navbar
