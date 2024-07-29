import { InputHTMLAttributes } from "react";

export function InputText(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full bg-transparent rounded-2xl border border-[#fdf2f7] px-6 py-2 text-[1.1875rem] text-reg-light"
      type="text"
    />
  )
}
