import './index.css'

import {Component} from 'react'

class Welcome extends Component {
  state = {isSubscribed: false, text: 'subscribe'}

  onChangeText = () => {
    const {isSubscribed} = this.state
    const {text} = this.state
    if (isSubscribed === false) {
      this.setState(prevState => ({isSubscribed: true, text: 'subscribed'}))
    } else {
      this.setState(prevState => ({isSubscribed: false, text: 'subscribe'}))
    }
  }

  render() {
    const {text} = this.state
    return (
      <div className="welcome-page-bg">
        <div>
          <h1 className="heading">Welcome</h1>
          <p className="description">Thank you! Happy Learning</p>
          <button className="subscribe-btn" onClick={this.onChangeText}>
            {text}
          </button>
        </div>
      </div>
    )
  }
}

export default Welcome
