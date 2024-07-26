import { TextareaHTMLAttributes } from "react";

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className="w-full h-44 bg-transparent rounded-2xl border px-6 py-2 text-[1.1875rem] text-reg-light"
    />
  )
}
