import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "./components/ui/card"
import { Input } from "./components/ui/input"
import { Textarea } from "./components/ui/textarea"
import { Button } from "./components/ui/button"
import { Checkbox } from "./components/ui/checkbox"

function FeedbackForm() {
  const [formData, setFormData] = useState({ name: "", email: "", feedback: "" })
  const [submitted, setSubmitted] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(formData)
    setFormData({ name: "", email: "", feedback: "" })
  }

  return (
    <Card className="p-4 w-full max-w-md">
      <CardHeader>
        <CardTitle>Feedback Form</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Input
            placeholder="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <Input
            type="email"
            placeholder="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <Textarea
            placeholder="Your feedback..."
            name="feedback"
            value={formData.feedback}
            onChange={handleChange}
            required
          />
          <Button type="submit">Submit</Button>
        </form>
        {submitted && (
          <div className="mt-4 text-sm">
            <p><strong>Name:</strong> {submitted.name}</p>
            <p><strong>Email:</strong> {submitted.email}</p>
            <p><strong>Feedback:</strong> {submitted.feedback}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function ImageSlideshow() {
  const images = [
    "https://via.placeholder.com/300x200?text=Image+1",
    "https://via.placeholder.com/300x200?text=Image+2",
    "https://via.placeholder.com/300x200?text=Image+3",
  ]
  const [index, setIndex] = useState(0)

  const prev = () => setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  const next = () => setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))

  return (
    <Card className="p-4 w-full max-w-md">
      <CardHeader>
        <CardTitle>Image Slideshow</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <img src={images[index]} alt="Slideshow" className="rounded-md mb-3" />
        <div className="flex gap-4">
          <Button onClick={prev}>Previous</Button>
          <Button onClick={next}>Next</Button>
        </div>
      </CardContent>
    </Card>
  )
}

function TodoList() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])

  const addTodo = () => {
    if (todo.trim()) {
      setTodos([...todos, { text: todo, done: false }])
      setTodo("")
    }
  }

  const toggleTodo = (index) => {
    setTodos((prev) =>
      prev.map((t, i) => (i === index ? { ...t, done: !t.done } : t))
    )
  }

  return (
    <Card className="p-4 w-full max-w-md">
      <CardHeader>
        <CardTitle>Todo List</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="Add a new todo"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
          />
          <Button onClick={addTodo}>Add</Button>
        </div>
        <div className="space-y-2">
          {todos.map((t, i) => (
            <div key={i} className="flex items-center gap-2">
              <Checkbox checked={t.done} onCheckedChange={() => toggleTodo(i)} />
              <span className={t.done ? "line-through text-gray-500" : ""}>
                {t.text}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 p-8 bg-gray-100">
      <FeedbackForm />
      <ImageSlideshow />
      <TodoList />
    </div>
  )
}
