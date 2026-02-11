"use client"

import { useState, useRef, useEffect } from "react"
import { motion, useAnimation } from "framer-motion"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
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
import { useInclinedPlane, InclinedPlaneState } from "@/hooks/useInclinedPlane"

export function InclinedPlaneModule() {
    const { params, updateParam, results } = useInclinedPlane({
        mass: 10,
        angle: 30,
        mu: 0.2,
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
                body: JSON.stringify({ moduleType: "INCLINE", params }),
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
    const [showComponents, setShowComponents] = useState(true)
    const blockControls = useAnimation()

    // Calculate block position (normalized along ramp length)
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        let animationFrame: number

        if (isPlaying && results.netForce > 0) {
            const dt = 1 / 60
            const animate = () => {
                setProgress(prev => {
                    const visualScale = 0.05
                    const newProgress = prev + (results.acceleration * visualScale)
                    if (newProgress > 100) {
                        setIsPlaying(false)
                        return 100
                    }
                    return newProgress
                })
                animationFrame = requestAnimationFrame(animate)
            }
            animationFrame = requestAnimationFrame(animate)
        }

        return () => cancelAnimationFrame(animationFrame)
    }, [isPlaying, results.acceleration, results.netForce])

    const handleReset = () => {
        setIsPlaying(false)
        setProgress(0)
    }

    // SVG Calculation
    const rampLength = 400
    const rampHeight = rampLength * Math.sin(params.angle * Math.PI / 180)
    const rampBase = rampLength * Math.cos(params.angle * Math.PI / 180)
    const originX = 50
    const originY = 450
    const topX = originX + rampBase
    const topY = originY - rampHeight
    const blockPosRatio = progress / 100
    const currentBlockX = topX - (blockPosRatio * rampBase)
    const currentBlockY = topY + (blockPosRatio * rampHeight)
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
                                AI-generated explanation for the current parameters.
                            </DialogDescription>
                        </DialogHeader>
                        {isExplaining ? (
                            <div className="flex flex-col items-center justify-center py-12 space-y-4">
                                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                                <p className="text-muted-foreground">Calculating forces and motion...</p>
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
                            <line x1="0" y1={originY} x2="500" y2={originY} stroke="currentColor" strokeWidth="2" />
                            <path
                                d={`M${originX},${originY} L${topX},${topY} L${topX},${originY} Z`}
                                fill="currentColor"
                                className="text-muted-foreground/20"
                                stroke="currentColor"
                                strokeWidth="2"
                            />
                            <text x={originX + 60} y={originY - 15} fontSize="12" fill="currentColor">
                                θ = {params.angle}°
                            </text>
                            <g transform={`translate(${currentBlockX}, ${currentBlockY}) rotate(${params.angle})`}>
                                <rect x="-25" y="-50" width="50" height="50" fill="hsl(var(--primary))" rx="4" />
                                <line x1="0" y1="-25" x2="0" y2={-25 - (results.normal * vecScale)} stroke="hsl(var(--chart-1))" strokeWidth="3" markerEnd="url(#arrow-normal)" />
                                {results.friction > 0 && (
                                    <line x1="0" y1="0" x2={-(results.friction * vecScale)} y2="0" stroke="hsl(var(--chart-2))" strokeWidth="3" markerEnd="url(#arrow-friction)" />
                                )}
                                {showComponents && (
                                    <>
                                        <line x1="0" y1="-25" x2={results.weightX * vecScale} y2="-25" stroke="hsl(var(--chart-3))" strokeDasharray="4 2" markerEnd="url(#arrow-wx)" />
                                        <line x1="0" y1="-25" x2="0" y2={-25 + (results.weightY * vecScale)} stroke="hsl(var(--chart-4))" strokeDasharray="4 2" markerEnd="url(#arrow-wy)" />
                                    </>
                                )}
                            </g>
                            <g transform={`translate(${currentBlockX}, ${currentBlockY})`}>
                                {!showComponents && (
                                    <line x1="0" y1="-25" x2="0" y2={-25 + (results.weight * vecScale)} stroke="hsl(var(--chart-5))" strokeWidth="3" markerEnd="url(#arrow-weight)" />
                                )}
                            </g>
                            <defs>
                                <marker id="arrow-normal" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                                    <path d="M0,0 L0,6 L9,3 z" fill="hsl(var(--chart-1))" />
                                </marker>
                                <marker id="arrow-friction" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                                    <path d="M0,0 L0,6 L9,3 z" fill="hsl(var(--chart-2))" />
                                </marker>
                                <marker id="arrow-wx" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                                    <path d="M0,0 L0,6 L9,3 z" fill="hsl(var(--chart-3))" />
                                </marker>
                                <marker id="arrow-wy" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                                    <path d="M0,0 L0,6 L9,3 z" fill="hsl(var(--chart-4))" />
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

                        <div className="absolute top-4 right-4 flex items-center gap-2 bg-background/80 p-2 rounded-md border text-xs">
                            <Switch checked={showComponents} onCheckedChange={setShowComponents} id="show-comp" />
                            <Label htmlFor="show-comp">Show Components</Label>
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
                                    <Label>Mass (m)</Label>
                                    <span className="text-sm text-muted-foreground">{params.mass} kg</span>
                                </div>
                                <Slider
                                    value={[params.mass]}
                                    min={1} max={50} step={1}
                                    onValueChange={([v]) => updateParam("mass", v)}
                                />
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <Label>Angle (θ)</Label>
                                    <span className="text-sm text-muted-foreground">{params.angle}°</span>
                                </div>
                                <Slider
                                    value={[params.angle]}
                                    min={0} max={90} step={1}
                                    onValueChange={([v]) => updateParam("angle", v)}
                                />
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <Label>Friction Coeff (μ)</Label>
                                    <span className="text-sm text-muted-foreground">{params.mu.toFixed(2)}</span>
                                </div>
                                <Slider
                                    value={[params.mu]}
                                    min={0} max={1} step={0.05}
                                    onValueChange={([v]) => updateParam("mu", v)}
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
                                    <p className="text-muted-foreground">Normal Force (N)</p>
                                    <p className="font-mono">{results.normal.toFixed(2)} N</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Friction Force (f)</p>
                                    <p className="font-mono">{results.friction.toFixed(2)} N</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Parallel Gravity (Wx)</p>
                                    <p className="font-mono">{results.weightX.toFixed(2)} N</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Perpendicular Gravity (Wy)</p>
                                    <p className="font-mono">{results.weightY.toFixed(2)} N</p>
                                </div>
                            </div>

                            <div className="mt-4 p-4 rounded-md bg-muted/50 border">
                                <div className="flex items-center justify-between">
                                    <span className="font-semibold">Net Acceleration (a)</span>
                                    <span className={`font-mono text-lg ${results.acceleration > 0 ? "text-green-500" : "text-muted-foreground"}`}>
                                        {results.acceleration.toFixed(2)} m/s²
                                    </span>
                                </div>
                                <p className="text-xs text-muted-foreground mt-2">
                                    {results.netForce > 0
                                        ? "Motion: Sliding Down"
                                        : "Motion: Static (Friction balances Gravity)"}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
