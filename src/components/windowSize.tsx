"use client";

import { useState, useEffect } from "react";
function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
    scrollX: typeof window !== "undefined" ? window.scrollX : 0,
    scrollY: typeof window !== "undefined" ? window.scrollY : 0,
  });

  const scrollToPosition = ({
    left,
    top,
    behavior = "auto",
  }: {
    left: number;
    top: number;
    behavior?: ScrollBehavior;
  }) => {
    window.scrollTo({
      top: top,
      left: left,
      behavior: behavior,
    });
    setWindowSize((prevSize) => ({
      ...prevSize,
      scrollX: left,
      scrollY: top,
    }));
  };

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
        scrollX: window.scrollX,
        scrollY: window.scrollY,
      });
    };

    const handleScroll = () => {
      setWindowSize((prevSize) => ({
        ...prevSize,
        scrollX: window.scrollX,
        scrollY: window.scrollY,
      }));
    };

    const handleScrollTo = (
      event: CustomEvent<{
        left: number;
        top: number;
        behavior?: ScrollBehavior;
      }>,
    ) => {
      scrollToPosition({
        left: event.detail.left,
        top: event.detail.top,
        behavior: event.detail.behavior || "auto",
      });
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("scrollTo", handleScrollTo as EventListener);

    handleResize();
    handleScroll();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scrollTo", handleScrollTo as EventListener);
    };
  }, []);

  return { windowSize, scrollToPosition };
}

export default useWindowSize;





