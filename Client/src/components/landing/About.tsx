import Image from "next/image";
import Meeting2 from "@/components/assets/Meeting2.jpg";
import Meeting3 from "@/components/assets/Meeting3.jpg";
import Man1 from "@/components/assets/Man1.jpg";
import People1 from "@/components/assets/People1.jpg";
import { Container } from "../ui/containers";
import { Button } from "../ui/button";
import { Check } from "lucide-react";

export function AboutUs() {
  return (
    <section id='about' className='max-w-screen-2xl w-full h-full relative bg-gray-100'>
      <Image
        src={Man1}
        alt='About'
        width={800}
        height={800}
        className='max-w-[800px] max-h-[500px] rounded-md w-full object-cover relative top-[-100px] mx-auto z-20'
      />
      <Container className='py-0 relative top-[-50px] gap-8'>
        <div className='z-20 max-w-[600px] mx-auto flex flex-col items-center '>
          <p className='text-blue-100'>OUR LITTLE STORY</p>
          <h2 className='text-white mt-3'>Something About us</h2>
        </div>
        <div className='grid z-20 grid-cols-1 lg:grid-cols-2 gap-10'>
          <p className='text-lg leading-[1.6] text-blue-100'>
            Payvault enables businesses and individuals to accept payments from anywhere in the world and convert them
            instantly into cryptocurrency. Whether you’re a freelancer, entrepreneur, or global enterprise, our secure
            and seamless solutions bridge the gap between traditional finance and digital assets.
          </p>
          <p className='text-lg leading-[1.6] text-blue-100'>
            With our state-of-the-art payment gateway, users can receive funds via bank transfers, credit cards, or
            alternative payment methods, ensuring fast and cost-effective transactions. We eliminate the complexity of
            cross-border payments, providing a simple and efficient way to transact globally.
          </p>
        </div>
        <div className='grid lg:grid-cols-2 mt-14 z-20'>
          <Image src={Meeting2} alt='About' className='w-full h-full object-cover' />
          <div className='flex flex-col gap-2 bg-white px-14 pt-16 pb-10'>
            <p> DID YOU KNOW THAT</p>
            <h2 className='text-blue-800 leading-[1.5] max-w-[400px]'>We are trusted by more than 5,000 clients</h2>
            <p className='text-[16px] my-5'>
              Payvault has revolutionized the way global transactions are handled. With thousands of satisfied users, we
              provide fast, secure, and seamless payment processing with real-time crypto conversion. Our innovative
              platform ensures financial flexibility and accessibility for businesses and individuals across the globe.
            </p>
            <Button variant={"outline"} className='border-blue-800 text-blue-800 hover:text-white ml-0'>
              Learn More
            </Button>
          </div>
          <div className='flex flex-col gap-2 bg-gray-900 px-14 pt-16 pb-10'>
            <h2 className='text-white max-w-[350px]'>Your Trusted Payment & Crypto Partner</h2>
            <p className='text-white text-lg'>
              We combine the best of traditional finance and blockchain technology to provide a seamless payment
              solution for a digital-first economy.
            </p>
            <div className='my-5 flex flex-col gap-3'>
              {[
                "Instant payments & crypto conversion",
                "Low transaction fees with high security",
                "Seamless integration for businesses & freelancers",
                "Multi-currency wallet with real-time exchange rates",
              ].map((item, index: number) => (
                <div className='flex gap-2 items-center' key={index}>
                  <Check className='text-white w-4 h-4' />
                  <p className='text-gray-300'>{item}</p>
                </div>
              ))}
            </div>
            <Button variant={"outline"} className='mt-2 ml-0'>
              Discover More
            </Button>
          </div>
          <Image src={Meeting3} alt='About' className='w-full h-full object-cover' />
        </div>
      </Container>

      <div className='bg-blue-950 opacity-75 max-h-[900px] w-full top-0 bottom-0 right-0 left-0 absolute z-10'></div>
      <Image
        src={People1}
        alt='About'
        width={300}
        height={200}
        className='w-full object-cover top-0 max-h-[900px] bottom-0 right-0 left-0 absolute z-0'
      />
    </section>
  );
}
