import React from "react"
import { useEffect, useRef, useState } from "react"

const size = 20
const width = 400
const height = 400

export default function App() {
  const canvasRef = useRef(null)
  const [running, setRunning] = useState(false)
  const [paused, setPaused] = useState(false)

  const snakeRef = useRef([{ x: 10, y: 10 }])
  const foodRef = useRef({ x: 5, y: 5 })
  const dirRef = useRef({ x: 1, y: 0 })

  const draw = () => {
    const ctx = canvasRef.current.getContext("2d")
    ctx.clearRect(0, 0, width, height)

    ctx.fillStyle = "lime"
    snakeRef.current.forEach(p => {
      ctx.fillRect(p.x * size, p.y * size, size, size)
    })

    ctx.fillStyle = "red"
    ctx.fillRect(foodRef.current.x * size, foodRef.current.y * size, size, size)
  }

  const move = () => {
    const head = {
      x: snakeRef.current[0].x + dirRef.current.x,
      y: snakeRef.current[0].y + dirRef.current.y
    }

    if (
      head.x < 0 ||
      head.y < 0 ||
      head.x >= width / size ||
      head.y >= height / size
    ) {
      setRunning(false)
      return
    }

    snakeRef.current.unshift(head)

    if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
      foodRef.current = {
        x: Math.floor(Math.random() * (width / size)),
        y: Math.floor(Math.random() * (height / size))
      }
    } else {
      snakeRef.current.pop()
    }
    draw()
  }

  useEffect(() => {
    const handleKey = e => {
      if (e.key === "ArrowUp" && dirRef.current.y !== 1) dirRef.current = { x: 0, y: -1 }
      if (e.key === "ArrowDown" && dirRef.current.y !== -1) dirRef.current = { x: 0, y: 1 }
      if (e.key === "ArrowLeft" && dirRef.current.x !== 1) dirRef.current = { x: -1, y: 0 }
      if (e.key === "ArrowRight" && dirRef.current.x !== -1) dirRef.current = { x: 1, y: 0 }
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey) }, [])

  useEffect(() => {
    if (!running || paused) return
    const interval = setInterval(move, 150)
    return () => clearInterval(interval) }, [running, paused])

  const startGame = () => {
    snakeRef.current = [{ x: 10, y: 10 }]
    dirRef.current = { x: 1, y: 0 }
    foodRef.current = { x: 5, y: 5 }
    setPaused(false)
    setRunning(true)
    setTimeout(draw, 0)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-black text-white">
      <canvas ref={canvasRef} width={width} height={height} className="border border-white"/>

      <div className="flex gap-4">
  <button onClick={startGame} className="px-4 py-2 bg-green-600 rounded"> Start </button>
  <button onClick={() => setPaused(true)} className="px-4 py-2 bg-red-600 rounded"> Stop </button>
  <button onClick={() => { setPaused(false) ; setRunning(true)}} className="px-4 py-2 bg-yellow-500 text-black rounded"> Resume </button>
   </div>
    </div>
  )
}
