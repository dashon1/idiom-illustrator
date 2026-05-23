import { useState, useEffect, useRef } from 'react'
import './App.css'
import { idioms, getRandomIdioms, type Idiom } from './data/idioms'

// Drawing canvas component
interface DrawingCanvasProps {
  onDraw: (dataUrl: string) => void
  isDrawing: boolean
  setIsDrawing: (v: boolean) => void
}

function DrawingCanvas({ onDraw, isDrawing, setIsDrawing }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [context, setContext] = useState<CanvasRenderingContext2D | null>(null)
  const [color, setColor] = useState('#000000')
  const [brushSize, setBrushSize] = useState(8)
  const lastPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (canvas) {
      canvas.width = 500
      canvas.height = 400
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        setContext(ctx)
      }
    }
  }, [])

  const getPosition = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height

    if ('touches' in e && e.touches.length > 0) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      }
    }
    if ('clientX' in e) {
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY,
      }
    }
    return { x: 0, y: 0 }
  }

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!context) return
    const pos = getPosition(e)
    lastPos.current = pos
    setIsDrawing(true)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !context) return
    e.preventDefault()
    const pos = getPosition(e)

    context.strokeStyle = color
    context.lineWidth = brushSize
    context.beginPath()
    context.moveTo(lastPos.current.x, lastPos.current.y)
    context.lineTo(pos.x, pos.y)
    context.stroke()

    lastPos.current = pos
  }

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false)
      const canvas = canvasRef.current
      if (canvas) {
        onDraw(canvas.toDataURL('image/png'))
      }
    }
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (context && canvas) {
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      onDraw('')
    }
  }

  return (
    <div className="drawing-container">
      <div className="canvas-wrapper">
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="drawing-canvas"
        />
      </div>
      <div className="drawing-tools">
        <div className="color-picker">
          <label>Color:</label>
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </div>
        <div className="brush-size">
          <label>Brush Size:</label>
          <input
            type="range"
            min="2"
            max="30"
            value={brushSize}
            onChange={(e) => setBrushSize(Number(e.target.value))}
          />
          <span>{brushSize}px</span>
        </div>
        <button className="clear-btn" onClick={clearCanvas}>
          Clear Canvas
        </button>
      </div>
    </div>
  )
}

// Confetti component for celebrations
function Confetti() {
  const confettiRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = confettiRef.current
    if (!container) return

    for (let i = 0; i < 100; i++) {
      const piece = document.createElement('div')
      piece.className = 'confetti-piece'
      piece.style.left = Math.random() * 100 + '%'
      piece.style.backgroundColor = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3', '#F38181', '#AA96DA'][Math.floor(Math.random() * 6)]
      piece.style.animationDelay = Math.random() * 2 + 's'
      piece.style.transform = `rotate(${Math.random() * 360}deg)`
      container.appendChild(piece)
    }

    return () => {
      container.innerHTML = ''
    }
  }, [])

  return <div ref={confettiRef} className="confetti-container" />
}

// Star rating component
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="star-rating">
      {[1, 2, 3].map(star => (
        <svg
          key={star}
          className={`star ${star <= rating ? 'filled' : ''}`}
          viewBox="0 0 24 24"
          fill={star <= rating ? '#FFD700' : 'none'}
          stroke="#FFD700"
          strokeWidth="2"
        >
          <polygon points="12,2 15,9 22,9 17,14 19,21 12,17 5,21 7,14 2,9 9,9" />
        </svg>
      ))}
    </div>
  )
}

// Main App
function App() {
  const [screen, setScreen] = useState<'home' | 'select-difficulty' | 'draw' | 'guess' | 'results'>('home')
  const [currentIdiom, setCurrentIdiom] = useState<Idiom | null>(null)
  const [idiomQueue, setIdiomQueue] = useState<Idiom[]>([])
  const [gameMode, setGameMode] = useState<'draw' | 'guess'>('draw')
  const [score, setScore] = useState(0)
  const [round, setRound] = useState(0)
  const [totalRounds] = useState(5)
  const [userGuess, setUserGuess] = useState('')
  const [drawingData, setDrawingData] = useState('')
  const [showFeedback, setShowFeedback] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy')
  const [drawings, setDrawings] = useState<{ idiom: Idiom; drawing: string }[]>([])
  const [showConfetti, setShowConfetti] = useState(false)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [isDrawing, setIsDrawing] = useState(false)

  const startGame = (mode: 'draw' | 'guess') => {
    setGameMode(mode)
    setScreen('select-difficulty')
  }

  const startWithDifficulty = (diff: 'easy' | 'medium' | 'hard') => {
    setDifficulty(diff)
    const newIdioms = getRandomIdioms(totalRounds, diff)
    setIdiomQueue(newIdioms)
    setCurrentIdiom(newIdioms[0])
    setRound(1)
    setScore(0)
    setDrawings([])
    setHintsUsed(0)
    setScreen(gameMode === 'draw' ? 'draw' : 'guess')
  }

  const handleDrawingComplete = (dataUrl: string) => {
    setDrawingData(dataUrl)
  }

  const submitDrawing = () => {
    if (currentIdiom && drawingData) {
      setDrawings([...drawings, { idiom: currentIdiom, drawing: drawingData }])
      nextRound()
    }
  }

  const submitGuess = () => {
    if (!currentIdiom || !userGuess.trim()) return

    const guessLower = userGuess.toLowerCase().trim()
    const answerLower = currentIdiom.phrase.toLowerCase()

    // Check if guess matches (allowing for some flexibility)
    const isAnswerCorrect = guessLower === answerLower ||
      guessLower.includes(answerLower) ||
      answerLower.includes(guessLower)

    if (isAnswerCorrect) {
      setScore(prev => prev + calculateScore())
      setIsCorrect(true)
      setShowConfetti(true)
    } else {
      setIsCorrect(false)
    }

    setShowFeedback(true)
  }

  const calculateScore = () => {
    const baseScore = difficulty === 'hard' ? 300 : difficulty === 'medium' ? 200 : 100
    const hintPenalty = hintsUsed * 50
    return Math.max(baseScore - hintPenalty, 50)
  }

  const nextRound = () => {
    setShowConfetti(false)
    setShowFeedback(false)
    setUserGuess('')
    setDrawingData('')
    setHintsUsed(0)

    if (round < totalRounds) {
      const nextIdx = round
      setCurrentIdiom(idiomQueue[nextIdx])
      setRound(prev => prev + 1)
    } else {
      setScreen('results')
    }
  }

  const revealAnswer = () => {
    setHintsUsed(prev => prev + 1)
    // Reveal hint - first letter or similar
  }

  const resetGame = () => {
    setScreen('home')
    setCurrentIdiom(null)
    setIdiomQueue([])
    setScore(0)
    setRound(0)
    setDrawings([])
    setShowFeedback(false)
    setIsCorrect(false)
    setHintsUsed(0)
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <h1>
          <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 19l7-7 3 3-7 7-3-3z" />
            <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
            <path d="M2 2l7.586 7.586" />
            <circle cx="11" cy="11" r="2" />
          </svg>
          Idiom Illustrator
        </h1>
        {screen !== 'home' && screen !== 'select-difficulty' && (
          <button className="home-btn" onClick={resetGame}>
            Home
          </button>
        )}
      </header>

      {/* Main Content */}
      <main className="app-main">
        {/* Home Screen */}
        {screen === 'home' && (
          <div className="screen home-screen">
            <div className="hero-section">
              <h2>Learn Idioms the Fun Way!</h2>
              <p>Discover the difference between literal and figurative meanings through drawing and guessing!</p>
            </div>

            <div className="mode-cards">
              <div className="mode-card" onClick={() => startGame('draw')}>
                <div className="mode-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 19l7-7 3 3-7 7-3-3z" />
                    <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                  </svg>
                </div>
                <h3>Draw the Idiom</h3>
                <p>See the phrase, draw the literal meaning!</p>
              </div>

              <div className="mode-card" onClick={() => startGame('guess')}>
                <div className="mode-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <h3>Guess the Idiom</h3>
                <p>See a drawing and guess the phrase!</p>
              </div>
            </div>

            <div className="features-preview">
              <h3>What You'll Learn</h3>
              <div className="feature-items">
                <div className="feature-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22,4 12,14.01 9,11.01" />
                  </svg>
                  <span>40+ Popular Idioms</span>
                </div>
                <div className="feature-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22,4 12,14.01 9,11.01" />
                  </svg>
                  <span>Drawing Canvas</span>
                </div>
                <div className="feature-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22,4 12,14.01 9,11.01" />
                  </svg>
                  <span>Three Difficulty Levels</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Difficulty Selection */}
        {screen === 'select-difficulty' && (
          <div className="screen difficulty-screen">
            <h2>Select Difficulty</h2>
            <p className="subtitle">
              {gameMode === 'draw' ? "Choose how challenging the idioms will be!" : "How tough do you want the drawings to be?"}
            </p>

            <div className="difficulty-cards">
              <div className="difficulty-card easy" onClick={() => startWithDifficulty('easy')}>
                <div className="diff-badge">Easy</div>
                <h3>Beginner</h3>
                <p>Simple idioms like "Raining cats and dogs"</p>
                <span className="points">100 pts/round</span>
              </div>

              <div className="difficulty-card medium" onClick={() => startWithDifficulty('medium')}>
                <div className="diff-badge">Medium</div>
                <h3>Growing</h3>
                <p>Common idioms like "Break the ice"</p>
                <span className="points">200 pts/round</span>
              </div>

              <div className="difficulty-card hard" onClick={() => startWithDifficulty('hard')}>
                <div className="diff-badge">Hard</div>
                <h3>Expert</h3>
                <p>Complex idioms like "Between a rock and a hard place"</p>
                <span className="points">300 pts/round</span>
              </div>
            </div>
          </div>
        )}

        {/* Drawing Screen */}
        {screen === 'draw' && currentIdiom && (
          <div className="screen draw-screen">
            <div className="game-header">
              <div className="round-info">
                Round {round}/{totalRounds}
              </div>
              <div className="score-info">
                Score: {score}
              </div>
              <div className="difficulty-badge" data-diff={difficulty}>
                {difficulty}
              </div>
            </div>

            <div className="draw-content">
              <div className="phrase-card">
                <h3>Draw This Idiom:</h3>
                <p className="phrase-text">"{currentIdiom.phrase}"</p>
                <p className="hint">Draw the LITERAL meaning (what the words actually describe)</p>
              </div>

              <DrawingCanvas
                onDraw={handleDrawingComplete}
                isDrawing={isDrawing}
                setIsDrawing={setIsDrawing}
              />

              <div className="action-buttons">
                <button
                  className="submit-btn"
                  onClick={submitDrawing}
                  disabled={!drawingData}
                >
                  Submit Drawing
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Guessing Screen */}
        {screen === 'guess' && currentIdiom && drawings.length > 0 && (
          <div className="screen guess-screen">
            <div className="game-header">
              <div className="round-info">
                Round {round}/{totalRounds}
              </div>
              <div className="score-info">
                Score: {score}
              </div>
              <div className="difficulty-badge" data-diff={difficulty}>
                {difficulty}
              </div>
            </div>

            <div className="guess-content">
              <div className="drawing-display">
                <img src={drawings[drawings.length - 1]?.drawing} alt="Drawing to guess" />
                <p className="literal-hint">
                  <strong>Hint:</strong> {drawings[drawings.length - 1]?.idiom.literalMeaning}
                </p>
              </div>

              <div className="guess-form">
                <h3>What idiom does this drawing represent?</h3>
                <div className="input-group">
                  <input
                    type="text"
                    value={userGuess}
                    onChange={(e) => setUserGuess(e.target.value)}
                    placeholder="Type your guess..."
                    onKeyDown={(e) => e.key === 'Enter' && !showFeedback && submitGuess()}
                    disabled={showFeedback}
                  />
                  {!showFeedback && (
                    <button className="submit-btn" onClick={submitGuess}>
                      Guess!
                    </button>
                  )}
                </div>
              </div>

              {showFeedback && (
                <div className={`feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
                  {isCorrect ? (
                    <>
                      <div className="feedback-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <polyline points="20,6 9,17 4,12" />
                        </svg>
                      </div>
                      <h3>Correct! 🎉</h3>
                      <p>The idiom was: "{currentIdiom.phrase}"</p>
                      <p className="meaning">"{currentIdiom.figurativeMeaning}"</p>
                      <StarRating rating={Math.max(1, 3 - Math.floor(hintsUsed))} />
                    </>
                  ) : (
                    <>
                      <div className="feedback-icon wrong">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </div>
                      <h3>Not quite!</h3>
                      <p>The idiom was: "{currentIdiom.phrase}"</p>
                      <p className="meaning">"{currentIdiom.figurativeMeaning}"</p>
                    </>
                  )}
                  <button className="next-btn" onClick={nextRound}>
                    {round < totalRounds ? 'Next Round' : 'See Results'}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Results Screen */}
        {screen === 'results' && (
          <div className="screen results-screen">
            {showConfetti && <Confetti />}

            <div className="results-card">
              <h2>Game Complete!</h2>
              <div className="final-score">
                <span className="score-label">Final Score</span>
                <span className="score-value">{score}</span>
              </div>

              <div className="results-summary">
                <div className="stat">
                  <span className="stat-value">{totalRounds}</span>
                  <span className="stat-label">Idioms Played</span>
                </div>
                <div className="stat">
                  <span className="stat-value">{difficulty}</span>
                  <span className="stat-label">Difficulty</span>
                </div>
              </div>

              <div className="results-gallery">
                <h3>Your Drawings</h3>
                <div className="gallery-grid">
                  {drawings.map((item, idx) => (
                    <div key={idx} className="gallery-item">
                      <img src={item.drawing} alt={`Drawing ${idx + 1}`} />
                      <p>{item.idiom.phrase}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="action-buttons">
                <button className="play-again-btn" onClick={() => startGame(gameMode)}>
                  Play Again
                </button>
                <button className="home-btn-large" onClick={resetGame}>
                  Back to Home
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App