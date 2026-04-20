import { FaMapLocation, FaServer, FaUser } from "react-icons/fa6";

export default function Main() {
  return (
    <main className="w-full">

      <section className="w-full py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">

          <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">
            <div className="max-w-[500px] text-center md:text-left">
              <h1 className="text-2xl md:text-4xl font-bold mb-4 md:mb-6 leading-tight">
                Want anything to be easy with LaslesVPN
              </h1>
              <p className="text-gray-500 mb-6">
                Provide a network for all your needs with ease and fun using LaslesVPN.
              </p>

              <button className="w-[200px] md:w-[250px] h-[50px] md:h-[60px] bg-red-600 text-white rounded-[10px] shadow-[0_10px_20px_rgba(255,0,0,0.4)] hover:shadow-[0_15px_25px_rgba(255,0,0,0.6)] transition">
                Get Started
              </button>
            </div>

            <img src="/imgs/section(1).png" alt="" className="w-[300px] md:w-[500px]" />
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center mt-12 md:mt-20 bg-white shadow-lg rounded-xl p-6 md:p-10 gap-6">

            <div className="flex items-center gap-4">
              <div className="bg-red-100 p-3 md:p-4 rounded-full">
                <FaUser className="text-red-500 text-lg md:text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-lg">90+</h3>
                <p className="text-gray-500">Users</p>
              </div>
            </div>

            <div className="hidden md:block h-12 w-px bg-gray-300"></div>

            <div className="flex items-center gap-4">
              <div className="bg-red-100 p-3 md:p-4 rounded-full">
                <FaMapLocation className="text-red-500 text-lg md:text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-lg">30+</h3>
                <p className="text-gray-500">Locations</p>
              </div>
            </div>

            <div className="hidden md:block h-12 w-px bg-gray-300"></div>

            <div className="flex items-center gap-4">
              <div className="bg-red-100 p-3 md:p-4 rounded-full">
                <FaServer className="text-red-500 text-lg md:text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-lg">50+</h3>
                <p className="text-gray-500">Servers</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      <section className="w-full py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-10">
          <img src="/imgs/section(2).png" alt="" className="w-[300px] md:w-[400px]" />

          <div className="max-w-[450px] text-center md:text-left">
            <h2 className="text-xl md:text-2xl font-bold mb-4">
              We Provide Many Features You Can Use
            </h2>
            <p className="text-gray-500 mb-6">
              You can explore the features that we provide with fun and have their own functions.
            </p>

            <ul className="space-y-3 text-gray-600">
              <li>✔ Powerfull online protection</li>
              <li>✔ Internet without borders</li>
              <li>✔ Supercharged VPN</li>
              <li>✔ No specific time limits</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-20 bg-gray-50 text-center">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <h2 className="text-xl md:text-2xl font-bold mb-3">Choose Your Plan</h2>
          <p className="text-gray-500 mb-10">
            Let's choose the package that is best for you
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="border rounded-xl p-6 hover:shadow-lg transition hover:border-red-500">
              <img src="/imgs/box.png" className="mx-auto mb-4" />
              <h3 className="font-bold mb-4">Free Plan</h3>
              <ul className="space-y-3 text-gray-600 mt-6">
                <li>✔ Unlimited Bandwitch</li>
                <li>✔ Encrypted Connection</li>
                <li>✔ No Traffic Logs</li>
                <li>✔ Works on All Devices</li>
              </ul>
              <h4 className="font-bold my-6">Free</h4>
              <button className="border px-6 py-2 rounded-full text-red-500 border-red-500 hover:bg-red-500 hover:text-white transition">
                Select
              </button>
            </div>

            <div className="border rounded-xl p-6 hover:shadow-lg transition hover:border-red-500">
              <img src="/imgs/box.png" className="mx-auto mb-4" />
              <h3 className="font-bold mb-4">Standard Plan</h3>
              <ul className="space-y-3 text-gray-600 mt-6">
                <li>✔ Unlimited Bandwitch</li>
                <li>✔ Encrypted Connection</li>
                <li>✔ Yes Traffic Logs</li>
                <li>✔ Works on All Devices</li>
                <li>✔ Connect Anywhere</li>
              </ul>
              <h4 className="font-bold my-6">$9 / mo</h4>
              <button className="border px-6 py-2 rounded-full text-red-500 border-red-500 hover:bg-red-500 hover:text-white transition">
                Select
              </button>
            </div>

            <div className="border rounded-xl p-6 hover:shadow-lg transition hover:border-red-500">
              <img src="/imgs/box.png" className="mx-auto mb-4" />
              <h3 className="font-bold mb-4">Premium Plan</h3>
              <ul className="space-y-3 text-gray-600 mt-6">
                <li>✔ Unlimited Bandwitch</li>
                <li>✔ Encrypted Connection</li>
                <li>✔ Yes Traffic Logs</li>
                <li>✔ Works on All Devices</li>
                <li>✔ Connect Anywhere</li>
                <li>✔ Get New Features</li>
              </ul>
              <h4 className="font-bold my-6">$12 / mo</h4>
              <button className="border px-6 py-2 rounded-full text-red-500 border-red-500 hover:bg-red-500 hover:text-white transition">
                Select
              </button>
            </div>

          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-20 text-center">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <h2 className="text-xl md:text-2xl font-bold mb-3">
            Huge Global Network of Fast VPN
          </h2>
          <p className="text-gray-500 mb-10">
            See LaslesVPN everywhere
          </p>

          <img src="/imgs/map.png" className="mx-auto w-full md:w-auto" />
        </div>
      </section>

      <section className="w-full py-16 md:py-20 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 text-center">
          <h2 className="text-xl md:text-2xl font-bold mb-10">
            Trusted by Thousands of Happy Customer
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="border p-6 rounded-xl hover:shadow-lg transition text-left">
              <p className="mb-4">“Wow... I am very happy to use this VPN”</p>
              <h4 className="font-bold">Viezh Robert</h4>
            </div>

            <div className="border p-6 rounded-xl hover:shadow-lg transition text-left">
              <p className="mb-4">“This is very unusual for my business”</p>
              <h4 className="font-bold">Yessica Christy</h4>
            </div>

            <div className="border p-6 rounded-xl hover:shadow-lg transition text-left">
              <p className="mb-4">“I like it because I like to travel”</p>
              <h4 className="font-bold">Kim Young Jou</h4>
            </div>

          </div>
        </div>
      </section>

      <section className="w-full py-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center bg-white shadow-xl p-6 md:p-10 rounded-xl gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-lg md:text-xl font-bold mb-2">
              Subscribe Now for Get Special Features!
            </h2>
            <p className="text-gray-500">
              Let's subscribe with us
            </p>
          </div>

          <button className="bg-red-500 text-white px-6 md:px-8 py-3 rounded-lg shadow-[0_10px_20px_rgba(255,0,0,0.4)] hover:scale-105 transition">
            Subscribe Now
          </button>
        </div>
      </section>

    </main>
  );
}