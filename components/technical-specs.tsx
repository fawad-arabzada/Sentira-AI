import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Cpu, FileText } from "lucide-react"

export function TechnicalSpecs() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Technical Specifications</CardTitle>
        <CardDescription>Model architecture details</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-accent/10 text-accent">
            <Cpu className="h-4 w-4" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium">Model Architecture</p>
            <p className="text-xs text-muted-foreground">Logistic Regression</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-accent/10 text-accent">
            <FileText className="h-4 w-4" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium">Feature Extraction</p>
            <p className="text-xs text-muted-foreground">TF-IDF + Lemmatization</p>
          </div>
        </div>
        <div className="pt-4 border-t border-border">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-primary">6</p>
              <p className="text-xs text-muted-foreground">Emotions</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">94%</p>
              <p className="text-xs text-muted-foreground">Accuracy</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
