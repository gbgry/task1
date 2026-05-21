// interface InputProps {
//   name: string;
//   control: Control<any>;
//   placeholder?: string;
//   type?: "text" | "password";
//   errMsg?: string;
// }

import { spread } from "axios";
import { Controller, type Control } from "react-hook-form";

// export const FormInput = ({
//   name,
//   control,
//   placeholder,
//   type = "text",
//   errMsg,
// }: InputProps) => {
//   return (
//     <div>
//       <Controller
//         name={name}
//         control={control}
//         render={({ field }) => (
//           <input
//             {...field}
//             placeholder={placeholder}
//             className={`w-full p-2.5 border rounded-lg bg-white shadow-sm transition-all text-gray-900 focus:outline-none focus:ring-2
//               ${
//                 errMsg
//                   ? "border-red-400 focus:ring-red-200 focus:border-red-500"
//                   : "border-gray-300 focus:ring-teal-100 focus:border-teal-600"
//               }`}
//           />
//         )}
//       />
//       {errMsg && (
//         <p className="text-red-600 text-xs mt-1 font-medium">{errMsg}</p>
//       )}
//     </div>
//   );
// };

interface inputProps {
  name: string;
  control: Control<any>;
  placeholder?: string;
  type?: "text" | "password";
  errMsg?: string;
}
export const FormInput = ({
  name,
  control,
  placeholder,
  type = "text",
  errMsg,
}: inputProps) => {
  return (
    <div className="w-full">
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <input
            {...field}
            placeholder={placeholder}
            type={type}
            className={`w-full p-2.5 border rounded-lg bg-white shadow-sm transition-all text-gray-900 focus:outline-none focus:ring-2 ${
              errMsg
                ? "border-red-400 focus:ring-red-200"
                : "border-gray-300 focus:ring-teal-100 focus:border-teal-600"
            }`}
          />
        )}
      />
      {errMsg && (
        <p className="text-red-600 text-xs mt-1 font-medium">{errMsg}</p>
      )}
    </div>
  );
};
