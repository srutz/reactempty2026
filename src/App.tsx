
import { useIdle, useWindowSize } from "@uidotdev/usehooks"
import { useEffect, useRef } from "react";

export function App() {
  const mainDiv = useRef<HTMLDivElement|null>(null)
  const idle = useIdle(50_000);
  const { width, height} = useWindowSize()
  useEffect(() => {
    if (mainDiv.current) {
      mainDiv.current.style = height && height < 300 
        ? "background-color: green"
        : "background-color: blue"
    }
  }, [height])
  if (idle) {
    return <div>Bitte loggen sie sich aus</div>
  }
  return (
    <div ref={mainDiv} className="w-screen h-screen p-8 flex items-center justify-center">
      Size {width} x {height}
    </div>
  )
}

/*
function useWindowSize() {
  const [ size, setSize] = useState({ 
    width: window.innerWidth, 
    height: window.innerHeight 
  })
  useEffect(() => {
    const listener = () => setSize({ 
      width: window.innerWidth, 
      height: window.innerHeight 
    })
    window.addEventListener("resize", listener)
    return () => window.removeEventListener("resize", listener)
  }, [])
  return size
}
*/