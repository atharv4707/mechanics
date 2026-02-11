import { InclinedPlaneModule } from "@/components/modules/InclinedPlane"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Suspense } from "react"
import { Loader2 } from "lucide-react"

export default function InclinedPlanePage() {
    return (
        <div className="container py-6 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Inclined Plane</h1>
                    <p className="text-muted-foreground">
                        Explore forces on a block sliding down a ramp with friction.
                    </p>
                </div>
            </div>

            <Suspense fallback={
                <div className="flex items-center justify-center min-h-[400px]">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            }>
                <InclinedPlaneModule />
            </Suspense>


            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Key Concepts</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h3 className="font-semibold">Normal Force (N)</h3>
                            <p className="text-sm text-muted-foreground">
                                The force perpendicular to the surface. On an incline, it balances the perpendicular component of gravity:
                                <span className="font-mono block mt-1 bg-muted p-1 rounded w-fit">N = mg cos(θ)</span>
                            </p>
                        </div>
                        <Separator />
                        <div>
                            <h3 className="font-semibold">Friction (f)</h3>
                            <p className="text-sm text-muted-foreground">
                                Resists motion. Kinetic friction depends on the normal force and coefficient of friction (μ):
                                <span className="font-mono block mt-1 bg-muted p-1 rounded w-fit">f = μN</span>
                            </p>
                        </div>
                        <Separator />
                        <div>
                            <h3 className="font-semibold">Net Force</h3>
                            <p className="text-sm text-muted-foreground">
                                The difference between the parallel component of gravity and friction:
                                <span className="font-mono block mt-1 bg-muted p-1 rounded w-fit">F_net = mg sin(θ) - f</span>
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
                            <li>Confusing sine and cosine components. Remember: <span className="font-mono">sin</span> slides (parallel), <span className="font-mono">cos</span> crushes (perpendicular).</li>
                            <li>Forgetting that friction opposes motion, correct signs are crucial.</li>
                            <li>Using mass instead of weight (mg) in force equations.</li>
                            <li>Assuming Normal force is always equal to weight (mg). It's <span className="font-mono">mg cos(θ)</span> on an incline!</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
