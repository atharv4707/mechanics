import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Scale, AlertTriangle } from "lucide-react"

export default function LearnPage() {
    return (
        <div className="container py-8 md:py-12 lg:py-24">
            <div className="mx-auto flex flex-col items-center space-y-4 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Explore Physics Modules</h2>
                <p className="max-w-[85%] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Select a topic to start visualizing and solving problems.
                </p>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">

                {/* Inclined Plane Card */}
                <Card className="flex flex-col">
                    <CardHeader>
                        <TrendingUp className="w-10 h-10 mb-2 text-primary" />
                        <CardTitle>Inclined Plane</CardTitle>
                        <CardDescription>
                            Analyze forces on a block on a ramp with friction.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <p className="text-sm text-muted-foreground">
                            Key concepts: Normal force, Friction, Components of Gravity, Net Force.
                        </p>
                    </CardContent>
                    <CardFooter>
                        <Link href="/learn/inclined-plane" className="w-full">
                            <Button className="w-full">Start Module</Button>
                        </Link>
                    </CardFooter>
                </Card>

                {/* Atwood Machine Card */}
                <Card className="flex flex-col">
                    <CardHeader>
                        <Scale className="w-10 h-10 mb-2 text-primary" />
                        <CardTitle>Atwood Machine</CardTitle>
                        <CardDescription>
                            Two masses connected by a pulley system.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <p className="text-sm text-muted-foreground">
                            Key concepts: Tension, Coupled Motion, System Acceleration.
                        </p>
                    </CardContent>
                    <CardFooter>
                        <Link href="/learn/atwood" className="w-full">
                            <Button className="w-full">Start Module</Button>
                        </Link>
                    </CardFooter>
                </Card>

                {/* Projectile Motion - Coming Soon */}
                <Card className="flex flex-col opacity-60">
                    <CardHeader>
                        <AlertTriangle className="w-10 h-10 mb-2 text-muted-foreground" />
                        <CardTitle>Projectile Motion</CardTitle>
                        <CardDescription>
                            2D Kinematics under gravity.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <p className="text-sm text-muted-foreground">
                            Coming soon. Tracks range, max height, and time of flight.
                        </p>
                    </CardContent>
                    <CardFooter>
                        <Button disabled variant="secondary" className="w-full">Coming Soon</Button>
                    </CardFooter>
                </Card>

            </div>
        </div>
    )
}
