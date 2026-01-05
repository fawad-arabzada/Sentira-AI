import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

interface HistoryLogProps {
  history: { text: string; emotion: string; timestamp: Date }[]
}

const emotionEmojis: Record<string, string> = {
  Joy: "😊",
  Sadness: "😢",
  Anger: "😠",
  Fear: "😨",
  Love: "🥰",
  Surprise: "😲",
}

export function HistoryLog({ history }: HistoryLogProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Clock className="h-4 w-4" />
          Recent Analysis
        </CardTitle>
        <CardDescription>History of detected emotions</CardDescription>
      </CardHeader>
      <CardContent>
        {history.length === 0 ? (
          <div className="text-center py-8 text-sm text-muted-foreground">
            No history yet. Start analyzing text to see results here.
          </div>
        ) : (
          <ScrollArea className="h-[300px] pr-4">
            <div className="space-y-3">
              {history.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 transition-colors hover:bg-muted"
                >
                  <div className="text-2xl flex-shrink-0">{emotionEmojis[item.emotion]}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.text}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">{item.emotion}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{item.timestamp.toLocaleTimeString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  )
}
