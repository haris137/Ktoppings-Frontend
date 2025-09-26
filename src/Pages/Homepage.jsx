import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function Homepage(params) {
  useGSAP(() => {
    var tl = gsap.timeline();

    tl.from("#mainC", {
      opacity: 0,
      duration: 1.5,
      delay: 0.5,
    })
    tl.from("#content", {
      y: -20,
      opacity: 0,
      scrollTrigger: {
        trigger: "#content",
        scroller: "body",
        scrub: 2,
      }
    })
  }, []);


  return (
    <>
      <div id="mainC" className="block relative w-full h-1/2 ">
        <img
          className="w-full h-full object-cover z-0 lg:hidden"
          src="/pizaa_Android.webp"
          alt="pizza"
        />
        <img
          className="w-full h-full object-cover z-0 hidden lg:rounded-2xl lg:block lg:w-[75%] lg:h-[50%] lg:m-auto"
          src="/pc_pizza.jpg"
          alt="pizza"
        />
        <div className="absolute inset-0  bg-black/40 lg:w-[75%] lg: m-auto lg:rounded-2xl"></div>
        <div className="absolute inset-0 flex flex-col justify-center items-center z-4 text-white">
          <p className="text-3xl font-anton tracking-wide">Premium Meat</p>
          <br />
          <p className="text-3xl font-anton tracking-wide">Toppings</p>
          <p className="lg:p-10 p-4 text-[4.5vw] sm:text-[3vmin] lg:text-[2.5vmin] font-semibold text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
            Elevate your pizza with our curated selection of high-quality meats <br />
            From savory pepperoni to smoky bacon,<br/>
            we have the perfect toppings to satisfy your cravings.
          </p>
          <Link to='/shop'>
            <button
              className="bg-red-500 text-white md:text-[2.5vmin] px-3 py-1 md:px-8 md:py-3 m-2 rounded-xl flex justify-center items-center shadow-md hover:bg-red-600 hover:scale-105 transition-all duration-200 cursor-pointer w-full max-w-xs mx-auto lg:mx-0"
            >
              Shop
            </button>
          </Link>
        </div>
      </div>

      <div id="content" className="mb-[20vmin] mt-[15vmin]">
        <p className="text-2xl font-federo font-bold p-[2vmin] lg:text-3xl lg:pl-[25vmin]">
          Featured Toppings
        </p>
        <p className="font-poiret font-semibold p-[2vmin] lg:p-[1vmin] lg:pl-[25vmin] lg:text-xl ">
          Discover our most popular meat toppings, perfect for any pizza.
        </p>

        <Link to='/shop'>
            <div className="grid grid-cols-2 md:flex md:justify-around md:ml-[20vmin] md:mr-[20vmin]">
              <div className="">
                <img
                  src="/top1.webp"
                  alt="item1"
                  className="h-[30vmin] w-[45vmin] object-cover m-[2vmin] mt-[5vmin] rounded-2xl cursor-pointer  hover:opacity-80 lg:mt-[2vmin]"
                />
                <p className="text-[4vmin] font-semibold pl-2">Pepperoni</p>
                <p className="text-[3vmin] md:text-[2.5vmin] font-light pl-2">
                  Classic pepperoni, thinly sliced
                  <br className="hidden lg:inline" /> and perfectly spliced
                </p>
              </div>
              <div className="">
                <img
                  src="/top2.webp"
                  alt="item1"
                  className="h-[30vmin] w-[45vmin] object-cover m-[2vmin] mt-[5vmin] rounded-2xl cursor-pointer hover:opacity-80 lg:mt-[2vmin]"
                />
                <p className="text-[4vmin] font-semibold pl-2">Bbq</p>
                <p className="text-[3vmin] md:text-[2.5vmin] font-light pl-2">
                  Savoury Bbq with a hint of <br className="hidden lg:inline" />{" "}
                  fennela nd garlic
                </p>
              </div>
              <div className="">
                <img
                  src="/top3.webp"
                  alt="item1"
                  className="h-[30vmin] w-[45vmin] object-cover m-[2vmin] mt-[5vmin] rounded-2xl cursor-pointer hover:opacity-80 lg:mt-[2vmin]"
                />
                <p className="text-[4vmin] font-semibold pl-2">Meat lover</p>
                <p className="text-[3vmin] md:text-[2.5vmin] font-light pl-2">
                  Crispy Meat smoked to <br className="hidden lg:inline" />{" "}
                  perfection for a rich flavor
                </p>
              </div>
            </div>
        </Link>
      </div>

      <div id="content">
        <p className="text-2xl font-federo font-bold p-[2vmin] lg:pl-[23vmin] mt-[5vmin]  lg:text-3xl">
          Why Choose Us?
        </p>
        <p className="text-3xl font-federo p-[2vmin] lg:pl-[23vmin] mt-[2vmin] lg:text-5xl">
          Our Commitment to Quality
        </p>
        <p className="text-[3vmin] font-light p-[2vmin] lg:pl-[23vmin]  lg:pl-25vmin lg:text-xl">
          We are commited to provide you the best meat toppings for your pizza.
        </p>

        <div className="grid grid-cols-2 p-4 lg:flex lg:justify-around lg:ml-[12vmin] lg:mr-[12vmin]">
          <div className="outline-1 outline-gray-400 w-[90%] p-3 mb-3 rounded-xl lg:w-[25%]">
            <div className="h-[6vmin] w-[6vmin] lg:h-[8vmin] lg:w-[8vmin] flex justify-center items-center">
              <img src="/fastDelivery.png" alt="Fast Delivery" />
            </div>
            <p className="font-semibold text-[4vmin] lg:text-xl">
              Fast delivery
            </p>
            <p className="font-light   lg:text-xl">
              Get your toppings deliverd quickly and efficiently.
            </p>
          </div>
          <div className="outline-1 outline-gray-400 w-[90%] h-[91%] p-3 mb-3 rounded-xl lg:w-[25%]">
            <div className="h-[6vmin] w-[6vmin] lg:h-[8vmin] mb-3 lg:w-[8vmin] flex justify-center items-center">
              <img src="/quality.png" alt="Fast Delivery" />
            </div>
            <p className="font-semibold text-[4vmin] lg:text-xl">
              Qualtiy Assurance
            </p>
            <p className="font-light   lg:text-xl">
              We source only the highest quality meats.
            </p>
          </div>
          <div className="outline-1 outline-gray-400 w-[90%] p-3 mb-3 rounded-xl lg:w-[25%]">
            <div className="h-[6vmin] w-[6vmin] lg:h-[8vmin] lg:w-[8vmin] flex justify-center items-center">
              <img src="/money.png" alt="Fast Delivery" />
            </div>
            <p className="font-semibold text-[4vmin] lg:text-xl">
              Satisfaction Guaranteed
            </p>
            <p className="font-light   lg:text-xl">
              If you're not satisfied, we'll make it right.
            </p>
          </div>          
        </div>

        <div className="p-6 flex justify-center items-center">
          <p className="text-[2.5vmin] text-gray-500 lg:text-[1.5vmin]">&copy;2024 Kohinoor Toppings. All rights reserved.</p>
        </div>
      </div>
    </>
  );
}
