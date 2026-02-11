"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, ArrowRight, Wand2 } from "lucide-react"
import { toast } from "sonner"

export default function SolverPage() {
    const router = useRouter()
    const [input, setInput] = useState("")
    const [isAnalyzing, setIsAnalyzing] = useState(false)

    const handleSolve = async () => {
        if (!input.trim()) return

        setIsAnalyzing(true)
        try {
            const response = await fetch("/api/ai/parse", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text: input }),
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.error || "Failed to analyze problem")
            }

            if (data.redirectUrl) {
                toast.success("Problem analyzed! Redirecting to simulation...")
                router.push(data.redirectUrl)
            } else {
                toast.error("Could not determine a matching simulation module.")
            }
        } catch (error) {
            console.error(error)
            toast.error("Something went wrong. Please try again.")
        } finally {
            setIsAnalyzing(false)
        }
    }

    return (
        <div className="container max-w-2xl py-12 space-y-8">
            <div className="text-center space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Physics Problem Solver</h1>
                <p className="text-muted-foreground text-lg">
                    Describe your problem in plain English, and we'll set up the simulation for you.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Wand2 className="h-5 w-5 text-primary" />
                        Describe the Scenario
                    </CardTitle>
                    <CardDescription>
                        Example: "A 10kg block slides down a 30 degree incline with 0.2 friction."
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Textarea
                        placeholder="Type your problem here..."
                        className="min-h-[150px] text-lg p-4 resize-none"
                        value={input}
                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setInput(e.target.value)}
                    />
                    <Button
                        className="w-full text-lg py-6"
                        size="lg"
                        onClick={handleSolve}
                        disabled={isAnalyzing || !input.trim()}
                    >
                        {isAnalyzing ? (
                            <>
                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                Analyzing Physics...
                            </>
                        ) : (
                            <>
                                Simulate & Solve
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </>
                        )}
                    </Button>
                </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div className="p-4 rounded-lg bg-muted/50 border">
                    <p className="font-medium text-foreground mb-1">Supported Modules:</p>
                    <ul className="list-disc pl-4 space-y-1">
                        <li>Inclined Plane</li>
                        <li>Atwood Machine</li>
                    </ul>
                </div>
                <div className="p-4 rounded-lg bg-muted/50 border">
                    <p className="font-medium text-foreground mb-1">Tips:</p>
                    <ul className="list-disc pl-4 space-y-1">
                        <li>Include units (kg, m/s, degrees)</li>
                        <li>Specify friction if needed</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
