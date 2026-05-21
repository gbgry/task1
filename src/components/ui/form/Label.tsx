import type { ReactNode } from "react";

interface LabelProps {
  children: ReactNode;
  htmlFor?: string;
}

export const FormLabel = ({ children, htmlFor }: LabelProps) => {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-sm font-semibold text-gray-700 mb-1"
    >
      {children}
    </label>
  );
};


