import Image from "next/image";
import { Coins, Globe, ShieldPlus } from "lucide-react";
import Btc from "@/components/assets/Btc.jpg";
import Piggy1 from "@/components/assets/Piggy1.jpg";
import Card2 from "@/components/assets/Card2.jpg";
import Dollars from "@/components/assets/Dollars.jpg";
import Calculator from "@/components/assets/Calculator.jpg";
import Coin3 from "@/components/assets/Coin3.jpg";
import House1 from "@/components/assets/House1.jpg";
import { LandingTitle } from "../ui/card";
import { Container } from "../ui/containers";
import { Reveal3 } from "@/app/components/animations/Text";

export function Services() {
  return (
    <>
      <div className='grid grid-cols-1 lg:grid-cols-3 max-w-screen-2xl mx-auto'>
        {payvaultFeatures.map((item, index: number) => (
          <div
            key={index}
            className='grid px-4 lg:px-10 py-8 lg:py-14 grid-cols-[32px,1fr] lg:grid-cols-[56px,1fr] gap-6 relative overflow-hidden'
          >
            <div className='bg-blue-900 opacity-75 w-full h-full top-0 bottom-0 right-0 left-0 absolute z-10'></div>
            <Image src={item.bg} alt='Backgroud Image' className=' absolute opacity-20 object-cover' />
            <item.icon className='w-8 lg:w-14 h-8 lg:h-14 z-20 text-white' />
            <div className='flex flex-col gap-5 z-20'>
              <h4 className='max-w-[200px]'>{item.title}</h4>
              <p className='text-blue-100'>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
      <Container id='service' className='pb-[220px] bg-gray-100'>
        <LandingTitle title='Services We Provide' text='Covered in these areas' />
        <div className='grid md:grid-cols-3 gap-10'>
          {services.map((service, index) => (
            <div key={index} className='bg-white'>
              <div className='h-[230px] overflow-hidden'>
                <Image
                  src={service.bg}
                  alt={service.title}
                  width={300}
                  height={400}
                  className='w-full object-cover transform transition-transform duration-1000 scale-100 hover:scale-110'
                />
              </div>
              <div className='px-8 py-10'>
                <h3 className='text-xl font-semibold text-blue-800 mb-4'>{service.title}</h3>
                <Reveal3>
                  <p className='text-gray-600'>{service.description}</p>
                </Reveal3>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}

const payvaultFeatures = [
  {
    bg: House1,
    icon: Globe,
    title: "Global Payment Acceptance",
    description: "Receive payments from anywhere in the world through bank transfers and credit card payments.",
  },
  {
    bg: Piggy1,
    icon: Coins,
    title: "Instant Crypto Conversion",
    description: "Convert received payments directly into cryptocurrency in real-time.",
  },
  {
    bg: Card2,
    icon: ShieldPlus,
    title: "Secure Transactions",
    description: "All transactions are encrypted and secured to ensure the safety of your funds.",
  },
];

const services = [
  {
    bg: Coin3,
    title: "Multi-Currency Support",
    description: "Accept payments in multiple currencies and convert them into cryptocurrency seamlessly.",
  },
  {
    bg: Card2,
    title: "Simple Integration",
    description: "Integrate Payvault into your website or app with minimal effort and easy-to-follow steps.",
  },
  {
    bg: Calculator,
    title: "Real-Time Exchange Rates",
    description: "Get the best exchange rates for converting fiat currency to cryptocurrency.",
  },
  {
    bg: Piggy1,
    title: "Wallet Integration",
    description: "Link your crypto wallet and receive funds directly in the cryptocurrency of your choice.",
  },
  {
    bg: Btc,
    title: "Transaction Monitoring",
    description: "Track and manage your payments with detailed transaction history and real-time notifications.",
  },
  {
    bg: Dollars,
    title: "Low Fees",
    description: "Enjoy competitive transaction fees compared to traditional payment platforms.",
  },
];
