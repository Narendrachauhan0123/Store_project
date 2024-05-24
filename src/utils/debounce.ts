import { useEffect, useRef, useState } from "react";

export default function useDebounce(func:any, args:any, ms = 500) {
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => func(args), ms);
  }, [args]);
}
