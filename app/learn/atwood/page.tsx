import { AtwoodMachineModule } from "@/components/modules/AtwoodMachine"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

import { Suspense } from "react"
import { Loader2 } from "lucide-react"

export default function AtwoodPage() {
    return (
        <div className="container py-6 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Atwood Machine</h1>
                    <p className="text-muted-foreground">
                        Analyze the acceleration and tension in a two-mass pulley system.
                    </p>
                </div>
            </div>

            <Suspense fallback={
                <div className="flex items-center justify-center min-h-[400px]">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            }>
                <AtwoodMachineModule />
            </Suspense>


            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Key Concepts</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h3 className="font-semibold">System Acceleration (a)</h3>
                            <p className="text-sm text-muted-foreground">
                                Derived from Newton's Second Law for the system. The net force driving motion is the difference in weights, and the mass resisting motion is the total mass:
                                <span className="font-mono block mt-1 bg-muted p-1 rounded w-fit">a = g(m₂ - m₁) / (m₁ + m₂)</span>
                            </p>
                        </div>
                        <Separator />
                        <div>
                            <h3 className="font-semibold">Tension (T)</h3>
                            <p className="text-sm text-muted-foreground">
                                The force exerted by the string. It is the same on both sides of the ideal pulley.
                                <span className="font-mono block mt-1 bg-muted p-1 rounded w-fit">T = 2g(m₁m₂) / (m₁ + m₂)</span>
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Common Mistakes</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                            <li>Thinking tension equals weight. If the system accelerates, T is NOT equal to mg!</li>
                            <li>Forgetting to add both masses in the denominator when calculating acceleration. The force moves <em>both</em> blocks.</li>
                            <li>Neglecting the sign conventions for direction (one moves up, one moves down).</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
