import React from "react";

interface InputProps {
  type?: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required: boolean;
  className?: string;
  name: string;
  autoComplete?: string;
}

const Input = ({
  type = "text",
  placeholder,
  value,
  onChange,
  required = true,
  className,
  name,
  autoComplete,
}: InputProps) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className={className}
      name={name}
      autoComplete={autoComplete}
    />
  );
};

export default Input;
