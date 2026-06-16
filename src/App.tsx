import { useEffect, useState } from "react"

export function App() {
  const [ quoteId, setQuoteId ] = useState(1)
  const { quote } = useQuote(quoteId);
  return (
    <>
      <div id="d1" className="w-screen h-screen p-8 flex flex-col items-center">
        {quote && <QuotePanel quote={quote} />}
      </div>
      <div className="flex gap-2">
        <button onClick={() => setQuoteId(quoteId - 1)}>Prev</button>
        <button onClick={() => setQuoteId(quoteId + 1)}>Next</button>
      </div>
    </>
  )
}

type Quote = { id: number, quote: string, author: string }

function useQuote(quoteId: number) {
  const [loading, setLoading] = useState(false)
  const [quote, setQuote] = useState<Quote|null>(null)
  console.log("useQuote calld with " + quoteId)
  useEffect(() => {
    (async() => {
      //setQuote(null)
      setLoading(true)
      try {
        const response = await fetch ("https://dummyjson.com/quotes/" + quoteId, {})
        const data = await response.json()
        setQuote(data)
      } finally {
        setLoading(false)
      }
    })()   // <-- IIFE
  }, [quoteId])
  return { quote: quote, loading: loading }
}

async function delay(delayMs: number) {
  return new Promise(resolve => setTimeout(resolve, delayMs))
}

function QuotePanel({ quote }: { quote: Quote }) {
  return (
    <div className="shadow-xl border border-gray-400 flex flex-col gap-2 p-2 m-2">
      <div>{quote.quote}</div>
      <div className="self-end text-sm">{quote.author}</div>
    </div>
  )
}





















function Clock() {
  const [counter, setCounter] = useState(1);
  const [date, setDate] = useState(new Date())
  useEffect(() => {
    console.log("rerun effect")
    const i = setInterval(() => {
      setDate(new Date())
      setCounter(counter + 1)
    }, 1_000)
    return () => {
      clearInterval(i)
    }
  }, [counter])

  console.log("rerender")
  return (
    <div>{date.toLocaleTimeString()} ({counter})</div>
  )
}


