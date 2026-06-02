
import Link from 'next/link'
import React from 'react'
import Image from 'next/image'

const Navbar = () => {
  return (
    <header>
        <nav>
            <Link href='/' className='logo'>
                <Image src="/icons/logo.png" alt="logo" width={24} height={24}></Image>
                <p>DevEvent</p>
            </Link>

            <ul>
                <Link href="/">Home</Link>
                <Link href="/">Events</Link>
                <Link href="/">Create Event</Link>
            </ul>
{/* <ul className="flex flex-row items-center gap-6">
  <li>
    <Link href="/" className="text-white hover:text-primary transition-colors">
      Home
    </Link>
  </li>
  <li>
    <Link href="/events" className="text-white hover:text-primary transition-colors">
      Events
    </Link>
  </li>
  <li>
    <Link href="/events/create" className="text-white hover:text-primary transition-colors">
      Create Event
    </Link>
  </li>
</ul> */}
        </nav>
    </header>
  )
}

export default Navbar