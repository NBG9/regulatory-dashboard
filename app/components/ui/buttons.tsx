"use client";

import { ButtonHTMLAttributes } from "react";

export default function RunButton(
  props: ButtonHTMLAttributes<HTMLButtonElement>
) {
  return (
    <button
      {...props}
      className="
        flex flex-col items-center
        px-4 py-2
        rounded-md
        border-none
        select-none
        touch-manipulation

        bg-[#6E6D70]
        text-[#DFDEDF]

        shadow-[0px_0.5px_1px_rgba(0,0,0,0.1),
                inset_0px_0.5px_0.5px_rgba(255,255,255,0.5),
                0px_0px_0px_0.5px_rgba(0,0,0,0.12)]

        hover:opacity-90
        active:scale-[0.99]

        focus:outline-none
        focus:shadow-[inset_0px_0.8px_0px_-0.25px_rgba(255,255,255,0.2),
                      0px_0.5px_1px_rgba(0,0,0,0.1),
                      0px_0px_0px_3.5px_rgba(58,108,217,0.5)]
      "
    />
  );
}