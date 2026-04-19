import React from "react";
import { useSpring, animated } from "@react-spring/web";

const Loading = () => {
  const props = useSpring({
    loop: true,
    from: { opacity: 0.4, transform: "scale(0.8)" },
    to: { opacity: 1, transform: "scale(1.1)" },
    config: { tension: 120, friction: 14 },
  });

  return (
    <div className="w-full h-screen flex flex-col justify-center items-center bg-black/40 backdrop-blur-md">

      {/* Animated Loader */}
      <animated.div style={props}>
        <div className="w-16 h-16 rounded-full bg-blue-400 shadow-lg shadow-blue-500/30"></div>
      </animated.div>

      {/* Text */}
      <p className="text-blue-400 text-lg font-medium mt-4 tracking-wide">
        Loading...
      </p>

    </div>
  );
};

export default Loading;
