import React from "react";

const LoginPage = () => {
  return (
    <>
    <div className="h-screen flex bg-gray-800">
      
      {/* Left Half (can be image or color) */}
      <div className="w-1/2 bg-gray-900 ">
        {/* Optional: put image/hero graphic here */}
        <img
          src="/src/assets/instagram-logo.png"
          alt="App preview"
          className="w-30 h-20 flex mt-10 px-5"
        />
        <div className="flex flex-col gap-5 items-center justify-center mt-10">
            <div className="text-white text-2xl">See everday moments from your</div>
            <div className="text-pink-700 text-2xl">close friends.</div>
        </div>
        <img src="/src/assets/instagram-logos.png" className="px-15" alt="" />
      </div>

      {/* Right Half (Login Form) */}
      <div className="w-1/2 flex items-center justify-center">
        <div className="w-full max-w-md bg-gray-800 border border-gray-800 p-8 rounded-lg shadow-sm">

          {/* Instagram Logo */}
          <div className="flex justify-center">
            <img
              src="/src/assets/instagram.png"
              alt="Instagram"
              className="bg-white w-36 mb-6"
            />
          </div>

          {/* Inputs */}
          <input
            type="text"
            placeholder="Phone, username or email"
            className="w-full h-10 bg-gray-800 border text-white rounded-lg px-3 mb-4 outline-none focus:ring-2 focus:ring-blue-300"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full h-10 bg-gray-800 border text-white rounded-lg px-3 mb-4 outline-none focus:ring-2 focus:ring-blue-300"
          />

          {/* Login Button */}
          <button className="w-full bg-blue-500 text-white font-semibold py-2 rounded text-sm hover:bg-blue-600 transition">
            Log In
          </button>

          
        {/* Divider */}
        <div className="flex items-center my-4">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="px-2 text-sm text-gray-500">OR</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        {/* Facebook Login */}
        <button className="w-full text-blue-700 font-semibold flex items-center justify-center space-x-2 text-sm">
          <svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M22 12.073C22 6.507 17.523 2 12 2S2 6.507 2 12.073c0 5.022 3.657 9.187 8.438 9.876v-6.99H7.898v-2.886h2.54V9.797c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.886h-2.33v6.99C18.343 21.26 22 17.095 22 12.073z" />
          </svg>
          Log in with Facebook
        </button>


      {/* Sign Up Section */}
      <div className="w-full max-w-md bg-gray-800 text-white p-4 mt-4 rounded text-center text-sm">
        Don’t have an account?{" "}
        <span className="text-blue-500 font-semibold cursor-pointer">
          Sign up
        </span>
      </div>

      {/* Download Section */}
      <div className="flex space-x-2 mt-4">
        <img
          src="/src/assets/appstore.png"
          alt="App Store"
          className="px-40 h-20"
        />
        </div>
        </div>
      </div>
    </div>
    
    </>
  );
};

export default LoginPage;
