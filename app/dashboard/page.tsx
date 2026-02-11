import { auth } from "@/lib/auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { TrendingUp, Scale, Clock } from "lucide-react"
import { redirect } from "next/navigation"

export default async function DashboardPage() {
    const session = await auth()

    if (!session?.user) {
        // redirect("/auth/signin") // Middleware handles this usually, but good to be safe
    }

    // Mock data fetching (replace with prisma call)
    // const problems = await prisma.savedProblem.findMany({ where: { userId: session.user.id } })
    const savedProblems = [
        { id: "1", moduleType: "INCLINE", params: { angle: 30, mass: 10 }, createdAt: new Date().toISOString() },
        { id: "2", moduleType: "ATWOOD", params: { m1: 5, m2: 8 }, createdAt: new Date(Date.now() - 86400000).toISOString() },
    ]

    return (
        <div className="container py-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">
                    Welcome back, {session?.user?.name || "Student"}. Here are your saved problems.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Solved</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12</div>
                        <p className="text-xs text-muted-foreground">+2 from last week</p>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-4">
                <h2 className="text-xl font-semibold tracking-tight">Saved Problems</h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {savedProblems.map((prob) => (
                        <Card key={prob.id}>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    {prob.moduleType === "INCLINE" ? <TrendingUp className="h-5 w-5 text-primary" /> : <Scale className="h-5 w-5 text-primary" />}
                                    {prob.moduleType === "INCLINE" ? "Inclined Plane" : "Atwood Machine"}
                                </CardTitle>
                                <CardDescription>
                                    {new Date(prob.createdAt).toLocaleDateString()}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                {prob.moduleType === "INCLINE" ? (
                                    <div className="text-sm text-muted-foreground">
                                        Angle: {prob.params.angle}°, Mass: {prob.params.mass}kg
                                    </div>
                                ) : (
                                    <div className="text-sm text-muted-foreground">
                                        m1: {prob.params.m1}kg, m2: {prob.params.m2}kg
                                    </div>
                                )}
                                <Link href={`/learn/${prob.moduleType === "INCLINE" ? "inclined-plane" : "atwood"}`}>
                                    <Button variant="outline" className="w-full mt-4">Resume</Button>
                                </Link>
                            </CardContent>
                        </Card>
                    ))}
                    <Card className="flex flex-col items-center justify-center p-6 border-dashed">
                        <p className="text-muted-foreground mb-4">Start a new problem</p>
                        <Link href="/learn">
                            <Button>Browse Modules</Button>
                        </Link>
                    </Card>
                </div>
            </div>
        </div>
    )
}
