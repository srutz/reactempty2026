import { Component } from "react"

export class ClockClassComponent extends Component<{}, { date: Date }> {
  private intervalId: ReturnType<typeof setInterval> | undefined

  constructor(props: {}) {
    super(props)
    this.state = { date: new Date() }
  }

  componentDidMount() {
    console.log("componentDidMount")
    this.intervalId = setInterval(() => {
      this.setState({ date: new Date() })
    }, 1_000)
  }

  componentWillUnmount() {
    clearInterval(this.intervalId)
  }

  render() {
    console.log("render")
    return (
      <div>{this.state.date.toLocaleTimeString()}</div>
    )
  }
}