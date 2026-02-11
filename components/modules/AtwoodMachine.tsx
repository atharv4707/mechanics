"use client"

import { useState, useEffect } from "react"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog"
import { Play, Pause, RotateCcw, BrainCircuit, Loader2 } from "lucide-react"
import { useAtwoodMachine } from "@/hooks/useAtwoodMachine"

export function AtwoodMachineModule() {
    const { params, updateParam, results } = useAtwoodMachine({
        m1: 5,
        m2: 10,
        g: 9.8,
    })

    // AI Explanation State
    const [isExplaining, setIsExplaining] = useState(false)
    const [explanation, setExplanation] = useState<{ explanation: string, steps: string[], commonMistakes: string[] } | null>(null)
    const [isDialogOpen, setIsDialogOpen] = useState(false)

    const handleAIExplain = async () => {
        setIsExplaining(true)
        setIsDialogOpen(true)
        try {
            const response = await fetch("/api/ai/explain", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ moduleType: "ATWOOD", params }),
            })
            const data = await response.json()
            setExplanation(data)
        } catch (error) {
            console.error("AI Error:", error)
        } finally {
            setIsExplaining(false)
        }
    }

    // Animation controls
    const [isPlaying, setIsPlaying] = useState(false)
    const [offsetY, setOffsetY] = useState(0)

    useEffect(() => {
        let animationFrame: number

        if (isPlaying && results.isMoving) {
            const animate = () => {
                setOffsetY(prev => {
                    const visualScale = 0.05
                    const newOffset = prev + (results.acceleration * visualScale)
                    if (Math.abs(newOffset) > 100) {
                        setIsPlaying(false)
                        return newOffset > 0 ? 100 : -100
                    }
                    return newOffset
                })
                animationFrame = requestAnimationFrame(animate)
            }
            animationFrame = requestAnimationFrame(animate)
        }

        return () => cancelAnimationFrame(animationFrame)
    }, [isPlaying, results.acceleration, results.isMoving])

    const handleReset = () => {
        setIsPlaying(false)
        setOffsetY(0)
    }

    // SVG Calculation
    const pulleyX = 250
    const pulleyY = 50
    const pulleyRadius = 40
    const m1X = pulleyX - pulleyRadius
    const m1BaseY = 250
    const m1Y = m1BaseY - offsetY * 2
    const m2X = pulleyX + pulleyRadius
    const m2BaseY = 250
    const m2Y = m2BaseY + offsetY * 2
    const vecScale = 2

    return (
        <div className="space-y-6">
            <div className="flex justify-end gap-2">
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button variant="outline" onClick={handleAIExplain} disabled={isExplaining}>
                            {isExplaining ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
                            AI Step-by-Step
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle>Step-by-Step Solution</DialogTitle>
                            <DialogDescription>
                                AI-generated explanation for the Atwood Machine configuration.
                            </DialogDescription>
                        </DialogHeader>
                        {isExplaining ? (
                            <div className="flex flex-col items-center justify-center py-12 space-y-4">
                                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                                <p className="text-muted-foreground">Analyzing tension and acceleration...</p>
                            </div>
                        ) : explanation ? (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="font-bold text-lg mb-2">Conceptual Overview</h3>
                                    <p className="text-muted-foreground">{explanation.explanation}</p>
                                </div>
                                <div className="space-y-3">
                                    <h3 className="font-bold text-lg">Solution Steps</h3>
                                    <div className="space-y-4">
                                        {explanation.steps.map((step, idx) => (
                                            <div key={idx} className="flex gap-4">
                                                <div className="flex-none w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                                                    {idx + 1}
                                                </div>
                                                <p className="pt-1">{step}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                {explanation.commonMistakes && (
                                    <div className="p-4 bg-muted rounded-lg border border-yellow-500/20">
                                        <h3 className="font-bold text-yellow-600 dark:text-yellow-400 mb-2">Common Pitfalls</h3>
                                        <ul className="list-disc pl-5 space-y-1 text-sm">
                                            {explanation.commonMistakes.map((mistake, idx) => (
                                                <li key={idx}>{mistake}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        ) : null}
                    </DialogContent>
                </Dialog>
                <Button variant="secondary">Save Simulation</Button>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <Card className="lg:col-span-1 overflow-hidden">
                    <CardHeader>
                        <CardTitle>Visualization</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center min-h-[400px] bg-slate-50 dark:bg-slate-950/50 rounded-md relative text-foreground">
                        <svg viewBox="0 0 500 500" className="w-full h-full max-w-[500px]">
                            <line x1="200" y1="10" x2="300" y2="10" stroke="currentColor" strokeWidth="4" />
                            <line x1="250" y1="10" x2="250" y2={pulleyY} stroke="currentColor" strokeWidth="2" />
                            <circle cx={pulleyX} cy={pulleyY} r={pulleyRadius} fill="none" stroke="currentColor" strokeWidth="4" />
                            <line x1={m1X} y1={pulleyY} x2={m1X} y2={m1Y} stroke="currentColor" strokeWidth="2" />
                            <line x1={m2X} y1={pulleyY} x2={m2X} y2={m2Y} stroke="currentColor" strokeWidth="2" />
                            <path d={`M${m1X},${pulleyY} A${pulleyRadius},${pulleyRadius} 0 0,1 ${m2X},${pulleyY}`} fill="none" stroke="currentColor" strokeWidth="2" />

                            <g transform={`translate(${m1X}, ${m1Y})`}>
                                <rect x="-20" y="0" width="40" height="40" fill="hsl(var(--chart-1))" rx="4" />
                                <text x="0" y="25" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">m1</text>
                                <line x1="0" y1="0" x2="0" y2={-(results.tension * vecScale)} stroke="hsl(var(--primary))" strokeWidth="3" markerEnd="url(#arrow-tension)" />
                                <line x1="0" y1="40" x2="0" y2={40 + (params.m1 * params.g * vecScale)} stroke="hsl(var(--chart-5))" strokeWidth="3" markerEnd="url(#arrow-weight)" />
                            </g>

                            <g transform={`translate(${m2X}, ${m2Y})`}>
                                <rect x="-20" y="0" width="40" height="40" fill="hsl(var(--chart-2))" rx="4" />
                                <text x="0" y="25" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">m2</text>
                                <line x1="0" y1="0" x2="0" y2={-(results.tension * vecScale)} stroke="hsl(var(--primary))" strokeWidth="3" markerEnd="url(#arrow-tension)" />
                                <line x1="0" y1="40" x2="0" y2={40 + (params.m2 * params.g * vecScale)} stroke="hsl(var(--chart-5))" strokeWidth="3" markerEnd="url(#arrow-weight)" />
                            </g>
                            <defs>
                                <marker id="arrow-tension" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                                    <path d="M0,0 L0,6 L9,3 z" fill="hsl(var(--primary))" />
                                </marker>
                                <marker id="arrow-weight" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                                    <path d="M0,0 L0,6 L9,3 z" fill="hsl(var(--chart-5))" />
                                </marker>
                            </defs>
                        </svg>

                        <div className="absolute bottom-4 left-4 flex gap-2">
                            <Button size="icon" variant={isPlaying ? "destructive" : "default"} onClick={() => setIsPlaying(!isPlaying)}>
                                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                            </Button>
                            <Button size="icon" variant="secondary" onClick={handleReset}>
                                <RotateCcw className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Parameters</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <Label className="text-chart-1">Mass 1 (Left)</Label>
                                    <span className="text-sm text-muted-foreground">{params.m1} kg</span>
                                </div>
                                <Slider
                                    value={[params.m1]}
                                    min={1} max={50} step={1}
                                    onValueChange={([v]) => updateParam("m1", v)}
                                />
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <Label className="text-chart-2">Mass 2 (Right)</Label>
                                    <span className="text-sm text-muted-foreground">{params.m2} kg</span>
                                </div>
                                <Slider
                                    value={[params.m2]}
                                    min={1} max={50} step={1}
                                    onValueChange={([v]) => updateParam("m2", v)}
                                />
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <Label>Gravity (g)</Label>
                                    <span className="text-sm text-muted-foreground">{params.g} m/s²</span>
                                </div>
                                <Slider
                                    value={[params.g]}
                                    min={1} max={20} step={0.1}
                                    onValueChange={([v]) => updateParam("g", v)}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Analysis</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-muted-foreground">Tension (T)</p>
                                    <p className="font-mono">{results.tension.toFixed(2)} N</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Net Force</p>
                                    <p className="font-mono">{Math.abs((params.m2 - params.m1) * params.g).toFixed(2)} N</p>
                                </div>
                            </div>

                            <div className="mt-4 p-4 rounded-md bg-muted/50 border">
                                <div className="flex items-center justify-between">
                                    <span className="font-semibold">System Acceleration (a)</span>
                                    <span className={`font-mono text-lg ${results.acceleration !== 0 ? "text-green-500" : "text-muted-foreground"}`}>
                                        {Math.abs(results.acceleration).toFixed(2)} m/s²
                                    </span>
                                </div>
                                <p className="text-xs text-muted-foreground mt-2">
                                    {results.direction === "balanced"
                                        ? "Balanced (No Motion)"
                                        : results.direction === "right-down"
                                            ? "Right Mass accelerating DOWN"
                                            : "Left Mass accelerating DOWN"}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
