
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Intro() {
  const navigate = useNavigate()
  const [typedText, setTypedText] = useState('')

  const fullText = 'A little about what I build.'

  useEffect(() => {
    let index = 0

    const typingInterval = window.setInterval(() => {
      index++
      setTypedText(fullText.slice(0, index))

      if (index >= fullText.length) {
        window.clearInterval(typingInterval)

        window.setTimeout(() => {
          navigate('/portfolio')
        }, 1800)
      }
    }, 150)

    return () => window.clearInterval(typingInterval)
  }, [navigate])

  return (
    <main className="intro-page">
      <div className="intro-content">

        <span className="intro-eyebrow">
          PORTFOLIO
        </span>

        <h1 className="intro-title">
  JAM KHALID.
</h1>

<p className="intro-typing">
  {typedText}
  <span className="typing-cursor">|</span>
</p>

       <p className="intro-typing">
</p>

      </div>
    </main>
  )
}

export default Intro
