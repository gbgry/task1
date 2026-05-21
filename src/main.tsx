import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./assets/css/global.css";
import { useForm } from "react-hook-form";
import { FormLabel } from "./components/ui/form/Label";
import { FormInput } from "./components/ui/form/Input";

const PreviewApp = () => {
  const { control } = useForm({
    defaultValues: { username: "", password: "" },
  });
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Login Visual Preview
        </h2>
        <div className="space-y-4">
<div>
<FormLabel>Username</FormLabel>
<FormInput name="username" control={control} placeholder="enter your password" />
</div>

<div>

</div>

        </div>
      </div>
    </div>
  );
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="flex text-2xl">hello world</div>
  </StrictMode>,
);
