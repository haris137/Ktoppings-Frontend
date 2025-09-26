import { useForm } from "react-hook-form";
import { useCart } from "../Context/context";
import axios from "axios"
import { Link } from "react-router-dom";

const FASTAPI_URL = import.meta.env.VITE_FASTAPI_ORDER_URL

export default function Checkout(params) {
  const {
    cart,
    getTotalPrice,
    setOrder,
  } = useCart();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async ( data) => {
    const order = {
        ...data,
        cart,
        total : getTotalPrice()
    }
    
    setOrder(order)
    console.log(order);
    
    try{
      const response = await axios.post(FASTAPI_URL, order)
      console.log("Server Response : ", response.data);
    } catch(error) {
      console.log("Error: ", error);
    }
    alert("Order placed ✅");
    reset();
  };

  return (
    <>
      <div className="flex flex-col md:flex-row justify-around items-center gap-8 px-4 py-6">
        <form
          action=""
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col justify-center items-center bg-white p-5 gap-5 w-full md:w-[45%] lg:w-[40%] rounded-2xl shadow-sm hover:shadow-xl transform transition-transform hover:scale-101 overflow-hidden"
        >
          <p className="text-xl md:text-2xl font-bold text-center mb-2">Order Details</p>

          {/* First Name */}
          <div className="w-full pr-5 pl-5">
            <input
              type="text"
              placeholder="First Name"
              {...register("firstName", { required: "First name is required" })}
              className="border rounded p-2 w-full focus:outine-none outline-none focus:ring-1 focus:ring-gray-700"
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm">{errors.firstName.message}</p>
            )}
          </div>
          {/* Last Name */}
          <div className="w-full pr-5 pl-5">
            <input
              type="text"
              placeholder="Last Name"
              {...register("lastName", { required: "Last name is required" })}
              className="border rounded p-2 w-full focus:outine-none outline-none focus:ring-1 focus:ring-gray-700"
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm">{errors.lastName.message}</p>
            )}
          </div>

          {/* Address  */}
          <div className="w-full pr-5 pl-5">
            <input
              type="text"
              placeholder="Address"
              {...register("address", { required: "Address is required" })}
              className="border rounded p-2 w-full focus:outine-none outline-none focus:ring-1 focus:ring-gray-500"
            />
            {errors.address && (
              <p className="text-red-500 text-sm">{errors.address.message}</p>
            )}
          </div>

          {/* City  */}
          <div className="w-full pr-5 pl-5">
            <input
              type="text"
              placeholder="City"
              {...register("city", { required: "City is required" })}
              className="border rounded p-2 w-full focus:outine-none outline-none focus:ring-1 focus:ring-gray-500"
            />
            {errors.city && (
              <p className="text-red-500 text-sm">{errors.city.message}</p>
            )}
          </div>

          {/* Whatsapp Number  */}
          <div className="w-full pr-5 pl-5">
            <input
              type="tel"
              placeholder="Whatsapp Number"
              {...register("whatsappNumber", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10,13}$/,
                  message: "Enter a valid number",
                },
              })}
              className="border rounded p-2 w-full focus:outline-none focus:ring-1 focus:ring-gray-500"
            />
            {errors.whatsappNumber && (
              <p className="text-red-500 text-sm">{errors.whatsappNumber.message}</p>
            )}
          </div>

          {/* E-mail */}
          <div className="w-full pr-5 pl-5">
            <input
              type="text"
              placeholder="E-mail"
              {...register("email", { required: "E-mail is required" })}
              className="border rounded p-2 w-full focus:outine-none outline-none focus:ring-1 focus:ring-gray-500"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>
          
          {/* Submit   */}
          <button
            type="submit"
            className="w-full cursor-pointer bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg mt-6 transition-colors font-semibold"
          >
            Place Order
          </button>
        </form>

        {/* Order summary */}
        <div className="bg-white shadow-xl w-full md:w-[45%] lg:w-[40%] p-6 rounded-2xl">
          <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">
            Order Summary
          </h3>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Subtotal</span>
              <span className="text-gray-900">Rs {getTotalPrice()}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-500">Shipping</span>
              <span className="text-gray-900">Rs 200</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-500">Tax</span>
              <span className="text-gray-900">Rs 150</span>
            </div>

            <hr className="my-3" />

            <div className="flex justify-between items-center">
              <span className="text-gray-500">Total</span>
              <span className="text-gray-900">
                Rs {(parseFloat(getTotalPrice()) + 200 + 150).toFixed(2)}
              </span>
            </div>

            <Link to='/shop'>
              <button className="w-full cursor-pointer bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg mt-6 transition-colors font-semibold">
                Change Order
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
