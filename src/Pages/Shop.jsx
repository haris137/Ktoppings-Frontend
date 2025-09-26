import { Plus, Minus} from "lucide-react";
import { useCart } from "../Context/context";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

function ShopPage() {
  useGSAP(() => {
    var tl = gsap.timeline();

    tl.from("#pizzaBox", {
      x: -100,
      opacity: 0,
      delay: 0.5,
      duration: 1,
    })
  }, []);


  const {
    cart,
    showCart,
    addToCart,
    updateQuantity,
    getItemQuantity,
    getTotalPrice,
  } = useCart();

  const pizzas = [
    {
      id: 1,
      name: "Pepperoni",
      price: 10.99,
      image:
          "/top1.webp"
    },
    {
      id: 2,
      name: "Sausage",
      price: 9.99,
      image:
        "/top2.webp"
    },
    {
      id: 3,
      name: "Bacon",
      price: 11.99,
      image:
        "/top3.webp"
    },
  ];

  return (
    <>
    <div className="w-full mx-auto mb-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Prodcts */}
          <div
          id="pizzaBox"
            className={`space-y-8 ${
              showCart ? "lg:col-span-1" : "lg:col-span-2"
            }`}
          >
            {pizzas.map((pizza) => (
              <div
                key={pizza.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transform transition-transform hover:scale-101 overflow-hidden"
              >
                <div className="flex flex-col lg:flex-row">
                  <div className="lg:w-1/2 p-8">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                      {pizza.name}
                    </h3>
                    <p className="text-xl text-gray-600 mb-6">
                      Rs {pizza.price}
                    </p>

                    {!getItemQuantity(pizza.id) ? (
                      <button
                        onClick={() => 
                          addToCart(pizza)                          
                        }
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg transition-colors flex items-center gap-2"
                      >
                        Add <Plus size={18} />
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(pizza.id, -1)}
                          className="bg-gray-100 hover:bg-gray-200 text-gray-700 w-10 h-10 rounded-lg transition-colors flex items-center justify-center"
                        >
                          <Minus size={18} />
                        </button>
                        <span className="text-lg font-semibold text-gray-900 w-8 text-center">
                          {getItemQuantity(pizza.id)}
                        </span>
                        <button
                          onClick={() => updateQuantity(pizza.id, 1)}
                          className="bg-gray-100 hover:bg-gray-200 text-gray-700 w-10 h-10 rounded-lg transition-colors flex items-center justify-center"
                        >
                          <Plus size={18} />
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="lg:w-1/2">
                    <img
                      src={pizza.image}
                      alt={pizza.name}
                      className="w-full h-64 lg:h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Cart */}
          {showCart && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm p-8 sticky top-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Your Cart
                </h2>

                {cart.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    Your cart is empty
                  </p>
                ) : (
                  <>
                    <div className="space-y-4 mb-6">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between py-3 border-b border-gray-100"
                        >
                          <div className="">
                            <h4 className="font-semibold text-gray-900">
                              {item.name}
                            </h4>
                            <p className="text-sm text-gray-500">
                              Rs {item.price}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="bg-gray-100 hover:bg-gray-200 text-gray-700 w-8 h-8 rounded-md transition-colors flex items-center justify-center"
                            >
                              <Minus size={18} />
                            </button>
                            <span className="font-semibold text-gray-900 w-6 text-center">
                              {item.quantity}
                            </span>

                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="bg-gray-100 hover:bg-gray-200 text-gray-700 w-8 h-8 rounded-md transition-colors flex items-center justify-center"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order summary */}
                    <div  className={`border-t border-gray-200 pt-6 `}>
                      <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
                      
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
                          <span className="text-gray-900">Rs {(parseFloat(getTotalPrice()) + 200 + 150).toFixed(2)}</span>
                        </div>

                        <Link to='/checkout'>
                          <button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 px-3 rounded-lg mt-6 transition-colors font-semibold cursor-pointer">
                            Checkout
                          </button>
                        </Link>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
      <div className="p-6 flex justify-center items-center">
          <p className="text-[2.5vmin] text-gray-500 lg:text-[1.5vmin]">&copy;2024 Kohinoor Toppings. All rights reserved.</p>
        </div>
    </>
  );
}

export default function Shop(params) {
  return (
    <>
        <ShopPage />
    </>
  );
}
