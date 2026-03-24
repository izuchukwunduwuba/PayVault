"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Card1 from "@/components/assets/Card1.jpg";
import Card2 from "@/components/assets/Card2.jpg";
import Crypto from "@/components/assets/Crypto.jpg";
import Coin3 from "@/components/assets/Coin3.jpg";
import Coin2 from "@/components/assets/Coin2.jpg";
import Calculator from "@/components/assets/Calculator.jpg";
import Btc1 from "@/components/assets/Btc1.jpg";
import { LandingTitle } from "../ui/card";
import { useIsMobile } from "@/lib/useMobile";

export function Cases() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isMobile = useIsMobile();
  const visibleCards = isMobile ? 1 : 4; // Show 1 slide on mobile, 4 on larger screens
  const totalSlides = cases.length - visibleCards + 1; // Number of dots needed

  // Function to handle dot navigation
  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  // Auto-scroll for mobile view
  useEffect(() => {
    if (isMobile) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % cases.length); // Loop through slides
      }, 3000); // Change slide every 3 seconds

      return () => clearInterval(interval); // Cleanup interval on unmount
    }
  }, [isMobile]);

  return (
    <section id='cases' className='py-8 lg:py-20 flex flex-col gap-14 bg-gray-100'>
      <LandingTitle title='Our Cases' text='View all works' />
      <div className='overflow-hidden relative w-full'>
        <div
          className='flex transition-transform duration-500 ease-in-out'
          style={{ transform: `translateX(-${currentIndex * (100 / visibleCards)}%)` }}
        >
          {cases.map((item, index) => (
            <div key={index} className={`flex-shrink-0 ${isMobile ? "w-full" : "w-1/4"}`}>
              {/* <div key={index} className='w-1/4 flex-shrink-0'> */}
              <div className='h-[350px] overflow-hidden'>
                <Image
                  src={item.image}
                  alt='Image'
                  width={400}
                  height={400}
                  className='w-full h-full object-cover transform transition-transform duration-1000 scale-100 hover:scale-110'
                />
              </div>
              <div className='relative overflow-hidden flex flex-col gap-3 px-7 pt-7 pb-[130px]'>
                <h4 className='text-xl font-semibold mb-2 z-20'>{item.title}</h4>
                <p className='mb-4 z-20 text-gray-200'>{item.description}</p>
                <Link href={item.link} className='text-white hover:text-blue-800 z-20'>
                  Read More →
                </Link>
                <div className='bg-blue-900 opacity-90 h-full w-full top-0 bottom-0 right-0 left-0 absolute z-10'></div>
                <Image
                  src={Card2}
                  alt='About'
                  width={300}
                  height={200}
                  className='w-full object-cover top-0 bottom-0 right-0 h-full left-0 absolute z-0'
                />
              </div>
            </div>
          ))}
        </div>
        <div className='flex justify-center absolute bottom-[80px] gap-2 z-20 w-full'>
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-8 border-2 border-white hover:bg-white h-[8px] ${
                currentIndex === index ? "bg-white" : "bg-transparent"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
}

const cases = [
  {
    image: Coin2,
    title: "Global Payment Processing",
    description:
      "Receive payments worldwide via bank transfers, credit cards, and alternative payment methods. Payvault ensures secure and seamless transactions.",
    link: "#",
  },
  {
    image: Btc1,
    title: "Instant Crypto Conversion",
    description:
      "Automatically convert received payments into cryptocurrency with real-time exchange rates, reducing currency conversion fees and delays.",
    link: "#",
  },
  {
    image: Card1,
    title: "Secure Transactions",
    description:
      "Leverage bank-grade security, encryption, and fraud detection systems to protect your transactions and assets from cyber threats.",
    link: "#",
  },
  {
    image: Crypto,
    title: "Multi-Currency Digital Wallet",
    description:
      "Store and manage multiple fiat currencies and cryptocurrencies in one unified secured wallet, providing flexibility for global transactions.",
    link: "#",
  },
  {
    image: Coin3,
    title: "Cross-Border Business Payments",
    description:
      "Empower your business to operate globally with fast and cost-effective cross-border transactions, eliminating banking inefficiencies.",
    link: "#",
  },
  {
    image: Calculator,
    title: "Freelancer & Contractor Payments",
    description:
      "Enable freelancers and remote workers to receive payments instantly and convert to crypto or withdraw in their preferred currency.",
    link: "#",
  },
];
