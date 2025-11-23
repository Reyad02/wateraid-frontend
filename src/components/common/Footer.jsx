import { Link } from "react-router";
import { MdOutlineEmail } from "react-icons/md";
import { IoCallOutline } from "react-icons/io5";
import { IoLocationOutline } from "react-icons/io5";
import { FaLinkedin } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaGoogle } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="text-white bg-primary py-8">
      <div className="max-w-7xl mx-auto flex justify-between">
        <div>
          <p className="text-black font-bold text-2xl pb-2">
            Rainwater Convention
          </p>
          <p className="">
            Leading the global conversation on sustainable water management.
          </p>
        </div>
        <div>
          <p className="text-black font-bold text-2xl pb-2">Quick Links</p>
          <div className="flex flex-col">
            <Link to="/">Home</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/registration">Registration</Link>
            <Link to="/admin">Admin</Link>
          </div>
        </div>
        <div>
          <p className="text-black font-bold text-2xl pb-2">Contact</p>
          <div className="flex flex-col">
            <p className="flex items-center gap-1">
              <MdOutlineEmail className="" /> info@rainwaterconvention.org
            </p>
            <p className="flex items-center gap-1">
              <IoCallOutline className="" /> +880 (123) 987-6542
            </p>
            <p className="flex items-center gap-1">
              <IoLocationOutline className="" /> Dhaka, Bangladesh
            </p>
          </div>
        </div>
        <div>
          <p className="text-black font-bold text-2xl pb-2">Follow Us</p>
          <div className="flex gap-4">
            <FaLinkedin className="w-5 h-5 cursor-pointer" />
            <FaFacebook className="w-5 h-5 cursor-pointer" />
            <FaXTwitter className="w-5 h-5 cursor-pointer" />
            <FaGoogle className="w-5 h-5 cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
