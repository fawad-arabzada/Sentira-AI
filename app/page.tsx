"use client"

import { useState } from "react"
import { Brain, Moon, Sun, Sparkles, Loader2, TrendingUp, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { EmotionChart } from "@/components/emotion-chart"
import { EmotionCard } from "@/components/emotion-card"
import { HistoryLog } from "@/components/history-log"
import { TechnicalSpecs } from "@/components/technical-specs"

export default function SentiraAI() {
  const [theme, setTheme] = useState<"light" | "dark">("dark")
  const [input, setInput] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<{
    emotion: string
    confidence: number
    distribution: { emotion: string; value: number }[]
  } | null>(null)
  const [history, setHistory] = useState<{ text: string; emotion: string; timestamp: Date }[]>([])

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    document.documentElement.classList.toggle("dark", newTheme === "dark")
  }

  // --- UPDATED REAL API CALL ---
  const detectEmotion = async () => {
    if (!input.trim()) return

    setIsAnalyzing(true)

    try {
      // Connect to your Python FastAPI Backend
      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input }),
      });

      if (!response.ok) {
        throw new Error("Backend connection failed. Is main.py running?");
      }

      const data = await response.json();

      // Mapping real backend data to the Frontend UI
      const newResult = {
        emotion: data.emotion,
        confidence: data.confidence * 100, // Converts 0.89 to 89%
        distribution: data.chartData.map((item: any) => ({
          emotion: item.name,
          value: item.value * 100,
        })),
      }

      setResult(newResult)
      
      // Update History Sidebar
      setHistory((prev) => [
        { 
          text: input.slice(0, 50) + (input.length > 50 ? "..." : ""), 
          emotion: data.emotion, 
          timestamp: new Date() 
        },
        ...prev.slice(0, 4),
      ])

    } catch (error) {
      console.error("Connection Error:", error);
      alert("Error: Please make sure your Python backend (main.py) is running on http://localhost:8000");
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme}`}>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="glow-effect">
                <Brain className="h-8 w-8 text-accent" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-balance">Sentira AI</h1>
                <p className="text-xs text-muted-foreground">Emotion Recognition System</p>
              </div>
              <span className="hidden sm:inline-block">
                <Badge variant="secondary" className="ml-2">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Group Assignment
                </Badge>
              </span>
            </div>
            <Button variant="outline" size="icon" onClick={toggleTheme} className="rounded-full bg-transparent">
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Express Your Feelings</CardTitle>
                  <CardDescription>Type any text to detect the underlying emotion using Logistic Regression</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="I'm feeling so excited about this project!"
                    className="min-h-[120px] resize-none text-base"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                  />
                  <Button
                    onClick={detectEmotion}
                    disabled={isAnalyzing || !input.trim()}
                    className="w-full sm:w-auto"
                    size="lg"
                  >
                    {isAnalyzing ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</>
                    ) : (
                      <><TrendingUp className="mr-2 h-4 w-4" /> Detect Emotion</>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {result && (
                <div className="space-y-6 animate-in fade-in duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <EmotionCard emotion={result.emotion} />
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Confidence Score</CardTitle>
                        <CardDescription>Model prediction certainty</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="text-center">
                          <div className="text-5xl font-bold text-primary">{result.confidence.toFixed(1)}%</div>
                          <p className="text-sm text-muted-foreground mt-2">
                            {result.confidence > 85 ? "Very High" : "High"}
                          </p>
                        </div>
                        <Progress value={result.confidence} className="h-2" />
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="h-5 w-5" /> Emotion Distribution
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <EmotionChart data={result.distribution} />
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>

            <div className="lg:col-span-4 space-y-6">
              <TechnicalSpecs />
              <HistoryLog history={history} />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}