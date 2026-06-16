
import { useState, type ComponentProps, type ReactNode } from "react";
import { quotes, type QuoteType} from "./data2"
import { useGeolocation, useNetworkState } from "@uidotdev/usehooks"

export function App() {
  const [ collapsed, setCollapsed ] = useState(false)
  const location = useGeolocation();
  const networkState = useNetworkState();
  return (
    <div className="w-screen h-screen flex flex-col items-stretch overflow-y-auto">
      <Text>{location.latitude} {location.longitude}</Text>
      <Text>{networkState.online ? "Online" : "Offline"}</Text>
      <button className="self-center" onClick={() => { setCollapsed(!collapsed) }}>Toggle</button>
      <VerticalBox collapsed={collapsed}>
        {quotes.map((quote) => (<Quote key={quote.id} quote={quote} />))}
      </VerticalBox>
    </div>
  )
}

function VerticalBox(props: { collapsed?: boolean, children: ReactNode }) {
  const { children, collapsed } = props
  return (<div className="flex flex-col gap-2">{
    collapsed ? <div>Hidden...</div> : children}</div>)
}


function mergeClasses(...classes: (string | boolean | undefined)[]) {
  return classes.filter((c) => !!c).join(" ")
}



type HorizontalBoxProps = 
  { children: ReactNode, className?: string } & ComponentProps<"div">


/*
 * Komponente deren Top-Level-Element von außen ansteuerbar ist
 */
function HorizontalBox({ children, className, ...rest }: HorizontalBoxProps) {
  return (
    <div className={mergeClasses("flex flex-row gap-2", className)} {...rest}>
      {children}
    </div>)
}

function Text({ small, children } : { small?: boolean, children: ReactNode }) {
  return (
    <div className={mergeClasses(small && "text-xs")}>{children}</div>
  )
}


function Quote(props: { quote: QuoteType }) {
  const quote = props.quote;
  return (
    <div className="p-4 m-4 flex flex-col gap-2 border border-gray-200 shadow-xl">
      <VerticalBox>
        <Text>{quote.quote}</Text>
        <HorizontalBox className="self-end border-b border-gray-400" >
          <Text small>{quote.author}</Text>
        </HorizontalBox>        
      </VerticalBox>
    </div>
  )
}
















// Typ-Vereinigungsmenge mittels & Operator
type MyDivProps = ComponentProps<"div"> & {
  myProp: string;
}

function MyDiv({ myProp, ...props }: MyDivProps) {
  return <div {...props}><span>{myProp}</span></div>
}

function UserMyDiv({ ...rest} : ComponentProps<"div">) {
  return (
    <MyDiv myProp="Hello" {...rest}></MyDiv>
  )
}


























