import { useState } from 'react'
import './App.css'

function App() {
  const [link, setLink] = useState('https://example.com')
  const [target, setTarget] = useState('_self')
  const [trigger, setTrigger] = useState('href')

  const handleClick = (e) => {
    if (trigger === 'location') {
      e.preventDefault()
      window.location.href = link
    }
    // If trigger is 'href', the default anchor behavior will handle it
  }

  return (
    <div className="app">
      <div className="container">
        <h1>🔗 Links Playground</h1>
        <p className="subtitle">Test universal links and deeplinks behavior in different webviews</p>
        
        <div className="form">
          <div className="form-group">
            <label htmlFor="link-input">Link URL</label>
            <input
              id="link-input"
              type="text"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="Enter a URL to test"
            />
          </div>

          <div className="form-group">
            <label htmlFor="target-select">Target</label>
            <select
              id="target-select"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
            >
              <option value="_self">_self (Same window/tab)</option>
              <option value="_blank">_blank (New window/tab)</option>
              <option value="_parent">_parent (Parent frame)</option>
              <option value="_top">_top (Full window)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Trigger Method</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="trigger"
                  value="href"
                  checked={trigger === 'href'}
                  onChange={(e) => setTrigger(e.target.value)}
                />
                <span>&lt;a href&gt; (Anchor tag)</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="trigger"
                  value="location"
                  checked={trigger === 'location'}
                  onChange={(e) => setTrigger(e.target.value)}
                />
                <span>location.href (JavaScript)</span>
              </label>
            </div>
          </div>

          <div className="button-container">
            <a
              href={link}
              target={target}
              rel="noopener noreferrer"
              onClick={handleClick}
              className="test-button"
            >
              Test Link
            </a>
          </div>

          <div className="info-panel">
            <h3>Current Configuration:</h3>
            <ul>
              <li><strong>URL:</strong> {link}</li>
              <li><strong>Target:</strong> {target}</li>
              <li><strong>Trigger:</strong> {trigger === 'href' ? '<a href>' : 'location.href'}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

