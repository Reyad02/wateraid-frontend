import { Input, Button } from "antd";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router";

const AdminLogin = () => {
  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL;
  const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD;

  const onSubmit = (data) => {
    const { email, password } = data;

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("adminDetails", JSON.stringify({ email }));

      navigate("/admin");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="bg-secondary min-h-screen flex justify-center items-center px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white py-8 px-10 rounded-lg shadow-lg max-w-md w-full flex flex-col gap-5"
      >
        <h2 className="text-2xl font-bold text-center mb-4">Admin Login</h2>

        <div>
          <label>Email *</label>
          <Controller
            name="email"
            control={control}
            rules={{ required: "Email is required" }}
            render={({ field }) => (
              <Input
                size="large"
                placeholder="Enter your email"
                type="email"
                {...field}
              />
            )}
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label>Password *</label>
          <Controller
            name="password"
            control={control}
            rules={{ required: "Password is required" }}
            render={({ field }) => (
              <Input.Password
                size="large"
                placeholder="Enter your password"
                {...field}
              />
            )}
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}
        </div>

        <Button
          type="primary"
          size="large"
          htmlType="submit"
          className="w-full font-semibold"
        >
          Login
        </Button>
      </form>
    </div>
  );
};

export default AdminLogin;
