import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function AboutUs(params) {
  useGSAP(() => {
    var tl = gsap.timeline();

    tl.from("#mainC", {
      opacity: 0,
      duration: 1.5,
      delay: 0.5,
    })
  }, []);

  return (
    <>
      <div className="flex flex-col justify-center items-center ">
        <div id="mainC" className=" relative w-full h-1/2  lg:w-[80%] lg:flex lg:justify-center">
          <img
            className="w-full h-full object-cover z-0 lg:hidden"
            src="/pizza_Android02.webp"
            alt="pizza"
          />
          <img
            className="w-full h-full object-cover z-0 hidden lg:rounded-2xl  lg:w-[75%] lg:h-[50%] lg:block"
            src="/pizza_pc02.webp"
            alt="pizza"
          />
          <div class="absolute inset-0  bg-black/30 lg:w-[75%]  lg:rounded-2xl lg:left-1/2 lg:-translate-x-1/2"></div>
          <div className="absolute inset-0 flex flex-col justify-center items-center z-4 text-white">
            <p className="text-4xl font-anton tracking-wide">Our Story</p>

            <p className="p-10 font-semibold">
              <span className="lg:ml-18">
                At Kohinoor Toppings we're passionate about{" "}
                <span className="ml-7 lg:ml-0">
                  crafting the perfect pizza experience.
                </span>
              </span>
              <span className="hidden lg:block">
                {" "}
                Our journey began with a simple idea: to elevate the humble
                pizza with premium flavoral meat toppings.
              </span>
            </p>
            <Link to='/shop'>
              <button className="bg-red-500 p-3 rounded-xl flex justify-center items-center hover:bg-red-600 cursor-pointer">
                Explore Our Toppings
              </button>
            </Link>
          </div>
        </div>
      </div>

      <div className="">
        <p className="text-xl font-federo font-bold p-[2vmin] pt-10 lg:text-2xl lg:pl-[42vmin]">
          Our Values
        </p>

        <p className="text-2xl font-federo font-bold p-[2vmin] pt-10 lg:pl-[42vmin] lg:text-4xl ">
          What we stand for
        </p>
        <p className="font-sans p-[2vmin] lg:p-[1vmin] lg:pl-[42vmin] lg:pr-[50vmin] ">
          At Pizza Meat Toppings, our values are the cornerstone of everything
          we do. We're committed to quality, sustainability, and customer
          satisfaction. Our toppings are crafted with care, using ethically
          sourced ingredients and sustainable practices. We believe in
          transparency, integrity, and delivering an exceptional experience to
          every customer. Join us in our mission to create a better, more
          delicious pizza world.
        </p>

        <div className="grid grid-cols-2 p-4 pt-15 lg:flex lg:justify-around lg:ml-[25vmin] lg:mr-[25vmin] lg:pt-25">
          <div className="outline-1 outline-gray-400 w-[90%] p-3 mb-3 rounded-xl lg:w-[25%]">
            <div className="h-[6vmin] w-[6vmin] lg:h-[8vmin] lg:w-[8vmin] flex justify-center items-center">
              <img src="/quality.png" alt="Fast Delivery" />
            </div>
            <p className="font-semibold text-[4vmin] lg:text-xl">Quality</p>
            <p className="font-light   lg:text-xl">
              We use only the finest cuts of meat, ensuring each topping is
              bursting with flavor and texture.
            </p>
          </div>
          <div className="outline-1 outline-gray-400 w-[90%] h-[91%] p-3 mb-3 rounded-xl lg:w-[25%]">
            <div className="h-[6vmin] w-[6vmin] lg:h-[8vmin] mb-3 lg:w-[8vmin] flex justify-center items-center">
              <img src="/recycle.png" alt="Fast Delivery" />
            </div>
            <p className="font-semibold text-[4vmin] lg:text-xl">
              Sustainability
            </p>
            <p className="font-light   lg:text-xl">
              We're committed to ethical sourcing and sustainable practices,
              minimizing our environmental impact.
            </p>
          </div>
          <div className="outline-1 outline-gray-400 w-[90%] p-3 mb-3 rounded-xl lg:w-[25%]">
            <div className="h-[6vmin] w-[6vmin] lg:h-[8vmin] lg:w-[8vmin] flex justify-center items-center">
              <img src="/leaf.png" alt="Fast Delivery" />
            </div>
            <p className="font-semibold text-[4vmin] lg:text-xl">
              Customer Satisfaction
            </p>
            <p className="font-light   lg:text-xl">
              Your satisfaction is our top priority. We strive to exceed your
              expectations with every order.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center gap-5 mt-20 mb-20 p-2">
          <p className="text-xl font-federo font-bold  lg:text-2xl">
            Get in touch
          </p>
          <p className="font-sans p-[2vmin] lg:p-[1vmin] lg:pl-[42vmin] lg:pr-[50vmin] ">
            Have question or feedback? We'd love to hear from you. Reach out to
            us and let us know how we can help.
          </p>
          <Link to='/contact'>
            <button className="bg-red-500 p-3 w-30  rounded-xl flex justify-center items-center text-white hover:bg-red-600 cursor-pointer">
              Contact Us
            </button>
          </Link>
        </div>
      <div className="p-6 flex justify-center items-center">
          <p className="text-[2.5vmin] text-gray-500 lg:text-[1.5vmin]">&copy;2024 Kohinoor Toppings. All rights reserved.</p>
        </div>
      </div>
    </>
  );
}
