"use client";

import { BeatLoader } from "react-spinners";
import clsx from "clsx";

export default function Loading () {
  return (
    <div
      className={clsx(
        "fixed inset-0 flex items-center justify-center w-screen h-screen",
        "bg-black/60 backdrop-blur-sm z-[9999]"
      )}
    >
      <div className="flex flex-col items-center justify-center">
        <BeatLoader color="#374f42a4" />
        <p
          className={clsx(
            "m-0 font-bold",
            "text-[28px] max-[305px]:text-[22px]",
            "text-[#374f42a4]",
            "bg-gradient-to-r from-transparent via-white/80 to-transparent",
            "bg-[length:200%_100%] bg-clip-text text-transparent inline-block",
            "animate-[shine_5s_linear_infinite]"
          )}
          style={{ animationDuration: "3s" }}
        >
          Loading, please wait...
        </p>
      </div>
    </div>
  );
};
