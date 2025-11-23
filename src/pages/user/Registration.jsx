import { Input } from "antd";
import TextArea from "antd/es/input/TextArea";
import axios from "axios";
import { useForm, Controller } from "react-hook-form";
import { toast } from "react-toastify";

const Registration = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const submissionData = {
        ...data,
        isApproved: false,
      };
      const response = await axios.post(
        "http://localhost:3000/api/register",
        submissionData
      );
      console.log(response.data);
      toast.success("Your registration has been submitted successfully. Please wait for admin approval.", {
        position: "bottom-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
      reset();
    } catch (error) {
      console.error(error);
      toast.error("Registration failed. Please try again.", {
        position: "bottom-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
      reset();
    }
  };

  return (
    <div className="bg-secondary min-h-screen flex flex-col justify-center items-center">
      <div className="w-full ">
        <form
          className="bg-white px-8 py-8 rounded-xl flex flex-col gap-4 max-w-7xl mx-auto"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex gap-8">
            <div className="w-full">
              <label>First Name *</label>

              <Controller
                name="fName"
                control={control}
                rules={{ required: "First Name is required" }}
                render={({ field }) => (
                  <Input
                    size="large"
                    placeholder="Enter Your First Name"
                    {...field}
                  />
                )}
              />

              {errors.fName && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.fName.message}
                </p>
              )}
            </div>

            <div className="w-full">
              <label>Last Name *</label>

              <Controller
                name="lName"
                control={control}
                rules={{ required: "Last Name is required" }}
                render={({ field }) => (
                  <Input
                    size="large"
                    placeholder="Enter Your Last Name"
                    {...field}
                  />
                )}
              />

              {errors.lName && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.lName.message}
                </p>
              )}
            </div>
          </div>

          <div className="w-full">
            <label>Email *</label>

            <Controller
              name="email"
              control={control}
              rules={{ required: "Email is required" }}
              render={({ field }) => (
                <Input
                  type="email"
                  size="large"
                  placeholder="Enter Your Email"
                  {...field}
                />
              )}
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="flex gap-8">
            <div className="w-full">
              <label>Phone Number</label>

              <Controller
                name="phoneNumber"
                control={control}
                render={({ field }) => (
                  <Input
                    size="large"
                    placeholder="Enter Your Phone Number"
                    {...field}
                  />
                )}
              />
            </div>

            <div className="w-full">
              <label>Organization</label>

              <Controller
                name="organization"
                control={control}
                render={({ field }) => (
                  <Input
                    size="large"
                    placeholder="Enter Your Organization"
                    {...field}
                  />
                )}
              />
            </div>
          </div>

          <div className="w-full">
            <label>Special Requirements</label>

            <Controller
              name="specialRequirements"
              control={control}
              render={({ field }) => (
                <TextArea
                  rows={4}
                  size="large"
                  placeholder="Any dietary restrictions, accessibility needs, or special requests..."
                  {...field}
                />
              )}
            />
          </div>

          <div className="flex justify-center mt-6">
            <button
              className="bg-primary text-xl font-bold text-white py-3 px-12 rounded-lg cursor-pointer"
              type="submit"
            >
              Complete Registration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registration;
