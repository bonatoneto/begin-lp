import { InputHTMLAttributes } from "react";

export function InputText(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full h-8 bg-transparent rounded-2xl border pl-5 text-[1.1875rem] text-reg-light"
      type="text"
    />
  )
}
