import { useForm } from "react-hook-form";
import axios from "axios"
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const FASTAPI_FEEDBACK_URL = "http://127.0.0.1:8000/feedback/"

export default function ContactUs() {

  useGSAP(() => {
    var tl = gsap.timeline();

    tl.from("#mainC", {
      opacity: 0,
      duration: 1.5,
      delay: 0.5,
    });
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async ( data) => {
    const feedback = data
    console.log("Contact Form Submitted:", data);

    try{
      const response = await axios.post(FASTAPI_FEEDBACK_URL, feedback)
      console.log("Server Response : ", response.data);
    } catch(error) {
      console.log("Error: ", error);
    }
    alert("Thanks for your feedback ✅");
  
    reset();    
  };

  return (
    <>
      <div id="mainC" className="">
        <div className="flex flex-col justify-center items-center ">
          <div className=" relative w-full h-1/2  lg:w-[80%] lg:flex lg:justify-center">
            <img
              className="w-full h-full object-cover z-0 lg:hidden"
              src="/pizza_pc03.jpg"
              alt="pizza"
            />
            <img
              className="w-full h-full object-cover z-0 hidden lg:rounded-2xl  lg:w-[70%] lg:h-[50%] lg:block"
              src="/pizza_pc03.jpg"
              alt="pizza"
            />
            <div className="absolute inset-0  bg-black/30 lg:w-[70%]  lg:rounded-2xl lg:left-1/2 lg:-translate-x-1/2"></div>
            <div className="absolute inset-0 flex flex-col justify-center items-center z-4 text-white">
              <p className="text-4xl font-anton tracking-wide lg:text-6xl">
                Get in Touch <br /> <span className="m-12 lg:m-20">today</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 m-2 lg:mt-20 ">
          <p className="font-sans  lg:text-xl p-[2vmin] lg:p-[1vmin] lg:pl-[45vmin] lg:pr-[45vmin] ">
            We would love to hear from you and please don't hesitate to contact
            us with any queries/feedback or just to say hello!{" "}
          </p>
          <p className="font-sans  lg:mt-5 lg:text-xl p-[2vmin] lg:p-[1vmin] lg:pl-[45vmin] lg:pr-[45vmin] ">
            {" "}
            We care about giving you great service
          </p>
          <p className="font-sans  lg:mt-5 lg:text-xl p-[2vmin] lg:p-[1vmin] lg:pl-[45vmin] lg:pr-[45vmin] ">
            But naturally occasionally things can go wrong and if you've
            experienced any issues with ordering or any aspect of an order,
          </p>
          <p className="font-sans  lg:mt-5 lg:text-xl p-[2vmin] lg:p-[1vmin] lg:pl-[45vmin] lg:pr-[45vmin] ">
            We guarantee to put right any problems you may have had.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex justify-center items-center flex-col m-8 lg:m-20">
          <input
            type="text"
            placeholder="Enter your name"
            {...register("name", { required: "Name is required" })}
            className="p-1 m-2 w-[80%] lg:w-[30%] border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-500 rounded"
          />
          {errors.name && (
              <p className="text-red-500 text-sm">{errors.Name.message}</p>
            )}
          <input
            type="tel"
            id="phone"            
            placeholder="Phone number (Whatsapp)"
            {...register("phone", { required: "Phone is required" })}
            className="p-1 m-2  w-[80%] lg:w-[30%] border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-500 rounded"            
          />
          {errors.phone && (
              <p className="text-red-500 text-sm">{errors.phone.message}</p>
            )}
          <textarea            
            placeholder="Send Feedback"
            {...register("feedback", { required: "Feedback is required" })} 
            className="p-1 m-2  w-[80%] lg:w-[30%] h-[10vh] lg:h-[20vh] border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-500 rounded"
          />
          {errors.feedback && (
              <p className="text-red-500 text-sm">{errors.feedback.message}</p>
            )}
          <button type="submit" className="bg-red-500 m-2 p-1.5 lg:p-2 rounded-xl flex justify-center items-center hover:bg-red-600 cursor-pointer text-white md:text-xl">
            Submit
          </button>
        </form>

        <div className="p-6 flex justify-center items-center">
          <p className="text-[2.5vmin] text-gray-500 lg:text-[1.5vmin]">
            &copy;2024 Kohinoor Toppings. All rights reserved.
          </p>
        </div>
      </div>
    </>
  );
}
