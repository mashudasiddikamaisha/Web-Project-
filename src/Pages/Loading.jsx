import React from "react";
import { useSpring, animated } from "@react-spring/web";

const Loading = () => {
  const props = useSpring({
    loop: true,
    from: { opacity: 0.4, transform: "scale(0.85)" },
    to: { opacity: 1, transform: "scale(1)" },
    config: { tension: 120, friction: 14 }
  });

  return (
    <div className="w-full h-screen flex flex-col justify-center items-center bg-[#f9fafb]">
      <animated.div
        style={props}
        className="w-16 h-16 rounded-full"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            backgroundColor: "#6b756a",
            boxShadow: "0 0 20px rgba(107, 117, 106, 0.4)"
          }}
        ></div>
      </animated.div>

      <p className="text-gray-600 text-lg font-medium mt-4">
        Loading...
      </p>
    </div>
  );
};

export default Loading;
