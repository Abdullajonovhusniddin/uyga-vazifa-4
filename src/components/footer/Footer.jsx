import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-100 py-16">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src="/imgs/Logo.png" alt="" className="" />
          </div>
          <p className="text-gray-500 mb-6">
            LaslesVPN is a private virtual network that has unique features and has high security.
          </p>

          <div className="flex gap-4 mb-6">
            <div className="bg-white p-3 rounded-full shadow cursor-pointer">
              <FaFacebookF className="text-red-500" />
            </div>
            <div className="bg-white p-3 rounded-full shadow cursor-pointer">
              <FaTwitter className="text-red-500" />
            </div>
            <div className="bg-white p-3 rounded-full shadow cursor-pointer">
              <FaInstagram className="text-red-500" />
            </div>
          </div>

          <p className="text-gray-400 text-sm">©2020LaslesVPN</p>
        </div>

        <div>
          <h3 className="font-bold mb-4">Product</h3>
          <ul className="space-y-2 text-gray-500">
            <li>Download</li>
            <li>Pricing</li>
            <li>Locations</li>
            <li>Server</li>
            <li>Countries</li>
            <li>Blog</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4">Engage</h3>
          <ul className="space-y-2 text-gray-500">
            <li>LaslesVPN ?</li>
            <li>FAQ</li>
            <li>Tutorials</li>
            <li>About Us</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4">Earn Money</h3>
          <ul className="space-y-2 text-gray-500">
            <li>Affiliate</li>
            <li>Become Partner</li>
          </ul>
        </div>

      </div>
    </footer>
  );
}