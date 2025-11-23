import Hero from "../../components/Hero";
import { FaCheckCircle } from "react-icons/fa";
import tank_img from "../../assets/premium_photo-1661964131234-fda88ca041c5.jpg";
import Heading from "../../components/common/Heading";
import first_person from "../../assets/pexels-olly-3760514.jpg";

const Home = () => {
  return (
    <div>
      <Hero />
      <div className="bg-secondary min-h-screen flex justify-between text-black items-center">
        <div className="max-w-7xl mx-auto flex justify-between items-center w-full gap-8">
          <div className="w-1/2 flex flex-col text-lg gap-4 text-left">
            <h1 className="font-bold text-4xl">
              Expert Talks & Keynote Sessions
            </h1>
            <p>
              Hear from renowned environmental specialists, engineers, and
              researchers who will share insights on rainwater harvesting
              techniques, water sustainability, and successful real-world
              projects.
            </p>
            <p>Speakers will discuss:</p>
            <div className="flex flex-col gap-2 ">
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-primary" />
                <p className="font-semibold">
                  Modern rainwater harvesting systems
                </p>
              </div>
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-primary" />
                <p className="font-semibold">Water resource management</p>
              </div>
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-primary" />
                <p className="font-semibold">
                  Climate impact on water availability
                </p>
              </div>
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-primary" />
                <p className="font-semibold">
                  Community-driven sustainability efforts
                </p>
              </div>
            </div>
          </div>
          <div className="w-1/2   text-right flex justify-end">
            <img className=" rounded-2xl" src={tank_img} alt="Hero Image" />
          </div>
        </div>
      </div>{" "}
      <div className="bg-white py-10 min-h-screen max-w-7xl mx-auto">
        <div className="flex justify-center">
          <Heading text={"Keynote Speakers"} />
        </div>
        <div className="mt-16 grid grid-cols-3 gap-8 gap-y-16 ">
          {/* Speaker 1 */}
          <div className="flex flex-col items-center text-center ">
            <img
              src={first_person}
              alt="Speaker 1"
              className="w-28 h-28 object-cover rounded-full mb-4"
            />
            <h3 className="text-xl font-semibold">Michael James</h3>
            <p className="text-secondary">Water Engineering Expert</p>
            <p className="max-w-64">
              Leading researcher in sustainable water systems at MIT
            </p>
          </div>
          {/* Speaker 2 */}
          <div className="flex flex-col items-center text-center ">
            <img
              src={first_person}
              alt="Speaker 2"
              className="w-28 h-28 object-cover rounded-full mb-4"
            />
            <h3 className="text-xl font-semibold">Michael James</h3>
            <p className="text-secondary">Water Engineering Expert</p>
            <p className="max-w-64">
              Leading researcher in sustainable water systems at MIT
            </p>
          </div>
          {/* Speaker 3 */}
          <div className="flex flex-col items-center text-center ">
            <img
              src={first_person}
              alt="Speaker 3 "
              className="w-28 h-28 object-cover rounded-full mb-4"
            />
            <h3 className="text-xl font-semibold">Michael James</h3>
            <p className="text-secondary">Water Engineering Expert</p>
            <p className="max-w-64">
              Leading researcher in sustainable water systems at MIT
            </p>
          </div>
          {/* Speaker 4 */}
          <div className="flex flex-col items-center text-center ">
            <img
              src={first_person}
              alt="Speaker 4"
              className="w-28 h-28 object-cover rounded-full mb-4"
            />
            <h3 className="text-xl font-semibold">Michael James</h3>
            <p className="text-secondary">Water Engineering Expert</p>
            <p className="max-w-64">
              Leading researcher in sustainable water systems at MIT
            </p>
          </div>
          {/* Speaker 5 */}
          <div className="flex flex-col items-center text-center ">
            <img
              src={first_person}
              alt="Speaker 5"
              className="w-28 h-28 object-cover rounded-full mb-4"
            />
            <h3 className="text-xl font-semibold">Michael James</h3>
            <p className="text-secondary">Water Engineering Expert</p>
            <p className="max-w-64">
              Leading researcher in sustainable water systems at MIT
            </p>
          </div>
          {/* Speaker  6*/}
          <div className="flex flex-col items-center text-center ">
            <img
              src={first_person}
              alt="Speaker 6"
              className="w-28 h-28 object-cover rounded-full mb-4"
            />
            <h3 className="text-xl font-semibold">Michael James</h3>
            <p className="text-secondary">Water Engineering Expert</p>
            <p className="max-w-64">
              Leading researcher in sustainable water systems at MIT
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#D9D9D9] py-16 ">
        <div className="flex justify-center pb-4">
          <Heading text={"Important Dates"} />
        </div>
        <div className="max-w-7xl mx-auto">
          <div className="mt-16 grid grid-cols-3 gap-16 gap-y-16 ">
            <div className="flex flex-col items-center text-center bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold">Abstract Submission</h3>
              <p className="text-primary text-xl font-semibold">
                20 November 2025
              </p>
            </div>

            <div className="flex flex-col items-center text-center bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold">
                Last Date of Submission
              </h3>
              <p className="text-primary text-xl font-semibold">
                20 November 2025
              </p>
            </div>
            <div className="flex flex-col items-center text-center bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold">
                Acceptance Notification
              </h3>
              <p className="text-primary text-xl font-semibold">
                20 November 2025
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
