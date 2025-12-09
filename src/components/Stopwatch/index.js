// Write your code here
import {Component} from 'react'
import './index.css'

class Stopwatch extends Component {
  state = {timeInSeconds: 0, isRunning: false}

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  onStart = () => {
    const {isRunning} = this.state
    if (!isRunning) {
      this.timerId = setInterval(this.updateTime, 1000)
      this.setState({isRunning: true})
    }
  }

  onStop = () => {
    clearInterval(this.timerId)
    this.setState({isRunning: false})
  }

  onReset = () => {
    clearInterval(this.timerId)
    this.setState({timeInSeconds: 0, isRunning: false})
  }

  updateTime = () => {
    this.setState(prevState => ({timeInSeconds: prevState.timeInSeconds + 1}))
  }

  getFormattedTime = () => {
    const {timeInSeconds} = this.state
    const minutes = Math.floor(timeInSeconds / 60)
    const seconds = Math.floor(timeInSeconds % 60)
    const stringifiedMinutes = minutes > 9 ? minutes : `0${minutes}`
    const stringifiedSeconds = seconds > 9 ? seconds : `0${seconds}`
    return `${stringifiedMinutes}:${stringifiedSeconds}`
  }

  render() {
    const formattedTime = this.getFormattedTime()

    return (
      <div className="app-container">
        <div className="stopwatch-card">
          <h1 className="heading">Stopwatch</h1>

          <div className="timer-container">
            <div className="timer-header">
              <img
                src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
                alt="stopwatch"
                className="timer-icon"
              />
              <p className="timer-text">Timer</p>
            </div>

            <h1 className="time-text">{formattedTime}</h1>

            <div className="buttons-container">
              <button
                type="button"
                className="button start-button"
                onClick={this.onStart}
              >
                Start
              </button>

              <button
                type="button"
                className="button stop-button"
                onClick={this.onStop}
              >
                Stop
              </button>

              <button
                type="button"
                className="button reset-button"
                onClick={this.onReset}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Stopwatch
