import Link from "next/link";
import { FaFacebook, FaTwitter, FaX, FaYoutube } from "react-icons/fa6";

export function Footer() {
  return (
    <footer className='bg-gray-800 text-white py-12'>
      <div className='container mx-auto px-4'>
        <div className='grid md:grid-cols-4 gap-8'>
          <div>
            <h3 className='text-xl font-bold mb-4'>Financity</h3>
            <p className='mb-2'>34 Hamston, Times Avenue NY</p>
            <p className='mb-2'>+1-3454-5678-77</p>
            <p>sales@goodlayers.com</p>
          </div>
          <div>
            <h3 className='text-xl font-bold mb-4'>Recent News</h3>
            <ul className='space-y-2'>
              <li>
                <Link href='#' className='hover:text-gray-300'>
                  I sink under the weight
                </Link>
              </li>
              <li>
                <Link href='#' className='hover:text-gray-300'>
                  Possession of my entire soul
                </Link>
              </li>
              <li>
                <Link href='#' className='hover:text-gray-300'>
                  I am so happy, my dear friend
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className='text-xl font-bold mb-4'>Useful Links</h3>
            <ul className='space-y-2'>
              <li>
                <Link href='#' className='hover:text-gray-300'>
                  About Us
                </Link>
              </li>
              <li>
                <Link href='#' className='hover:text-gray-300'>
                  Our Team
                </Link>
              </li>
              <li>
                <Link href='#' className='hover:text-gray-300'>
                  Our Services
                </Link>
              </li>
              <li>
                <Link href='#' className='hover:text-gray-300'>
                  News
                </Link>
              </li>
              <li>
                <Link href='#' className='hover:text-gray-300'>
                  Career
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className='text-xl font-bold mb-4'>Follow Us</h3>
            <div className='flex space-x-4'>
              {socials.map((item: any, index: number) => (
                <Link key={index} href={item.url} className='hover:text-gray-300'>
                  <item.icon className='w-6 h-6' />
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className='mt-8 pt-8 border-t border-gray-700 text-center'>
          <p>&copy; {new Date().getFullYear()} Financity. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export const socials = [
  {
    icon: FaFacebook,
    url: "#",
  },
  {
    icon: FaYoutube,
    url: "#",
  },
  {
    icon: FaTwitter,
    url: "#",
  },
];
