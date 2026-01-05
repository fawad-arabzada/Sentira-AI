import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const emotionConfig: Record<string, { emoji: string; color: string; bgColor: string; description: string }> = {
  Joy: {
    emoji: "😊",
    color: "text-yellow-600 dark:text-yellow-400",
    bgColor: "bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-800",
    description: "Happiness and contentment",
  },
  Sadness: {
    emoji: "😢",
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800",
    description: "Sorrow and melancholy",
  },
  Anger: {
    emoji: "😠",
    color: "text-red-600 dark:text-red-400",
    bgColor: "bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800",
    description: "Frustration and irritation",
  },
  Fear: {
    emoji: "😨",
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800",
    description: "Anxiety and worry",
  },
  Love: {
    emoji: "🥰",
    color: "text-pink-600 dark:text-pink-400",
    bgColor: "bg-pink-50 dark:bg-pink-950/30 border-pink-200 dark:border-pink-800",
    description: "Affection and warmth",
  },
  Surprise: {
    emoji: "😲",
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800",
    description: "Astonishment and wonder",
  },
}

interface EmotionCardProps {
  emotion: string
}

export function EmotionCard({ emotion }: EmotionCardProps) {
  const config = emotionConfig[emotion] || emotionConfig.Joy

  return (
    <Card className={cn("transition-all duration-300", config.bgColor)}>
      <CardHeader>
        <CardTitle className="text-lg">Primary Emotion</CardTitle>
        <CardDescription>Detected sentiment category</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center py-6">
        <div className="text-8xl mb-4 animate-in zoom-in duration-500">{config.emoji}</div>
        <h3 className={cn("text-3xl font-bold mb-2", config.color)}>{emotion.toUpperCase()}</h3>
        <p className="text-sm text-muted-foreground">{config.description}</p>
      </CardContent>
    </Card>
  )
}
