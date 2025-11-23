import { Button } from "antd";
import hero_img from "../assets/pexels-mubariz-mammadli-269811889-16765853.jpg";
const Hero = () => {
  return (
    <div className="bg-primary min-h-screen flex justify-between text-white items-center">
      <div className="max-w-7xl mx-auto flex justify-between items-center w-full">
        <div className="w-1/2 flex flex-col gap-4 text-left">
          <h1 className="font-bold text-5xl">
            Join the National <br />
            <span className="text-secondary">Rainwater Convention 2025</span>
          </h1>
          <p className="text-xl text-[#DBEAFE]">
            A gathering of experts, enthusiasts, and pioneers dedicated to
            advancing rainwater harvesting and sustainable water management
            practices for a better tomorrow.
          </p>
          <div className="flex gap-4 mt-4 text-lg font-bold">
            <Button
              type="primary"
              style={{
                background: "#ffffff",
                color: "#023E8A",
                padding: "24px 36px",
                fontWeight: "bold",
                fontSize: "18px",
              }}
            >
              Register Now
            </Button>
            <Button
              style={{
                background: "transparent",
                color: "#ffffff",
                padding: "24px 36px",
                fontWeight: "bold",
                fontSize: "18px",
              }}
            >
              Learn More
            </Button>{" "}
          </div>
        </div>
        <div className="w-1/2   text-right flex justify-end">
          <img
            className="rounded-full object-cover object-top w-96 h-96"
            src={hero_img}
            alt="Hero Image"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
