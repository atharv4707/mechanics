import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, Layers, Zap } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32">
        <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center">
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            Master Mechanics with <br className="hidden sm:inline" />
            <span className="text-primary">Interactive AI Visuals</span>
          </h1>
          <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
            MechViz helps students visualize complex physics problems.
            Paste any problem and watch it come to life with AI-driven simulations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/solve">
              <Button size="lg" className="gap-2 text-lg px-8 py-6">
                Solve a Problem <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/learn">
              <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                Explore Modules
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className="container space-y-6 bg-slate-50 py-8 dark:bg-transparent md:py-12 lg:py-24">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl">
            Features
          </h2>
          <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
            Interactive tools designed to help you understand the &quot;why&quot; behind the equations.
          </p>
        </div>
        <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-4">
          <div className="relative overflow-hidden rounded-lg border bg-background p-2">
            <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
              <Layers className="h-12 w-12 text-primary" />
              <div className="space-y-2">
                <h3 className="font-bold">Text-to-Sim</h3>
                <p className="text-sm text-muted-foreground">
                  Paste your problem. AI parses values and sets up the lab.
                </p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg border bg-background p-2">
            <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
              <Zap className="h-12 w-12 text-primary" />
              <div className="space-y-2">
                <h3 className="font-bold">Step-by-Step</h3>
                <p className="text-sm text-muted-foreground">
                  Get a detailed breakdown of forces and equations.
                </p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg border bg-background p-2">
            <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
              <BookOpen className="h-12 w-12 text-primary" />
              <div className="space-y-2">
                <h3 className="font-bold">AI Tutor</h3>
                <p className="text-sm text-muted-foreground">
                  Conceptual help for every scenario you create.
                </p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg border bg-background p-2">
            <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
              <ArrowRight className="h-12 w-12 text-primary" />
              <div className="space-y-2">
                <h3 className="font-bold">Live Vectors</h3>
                <p className="text-sm text-muted-foreground">
                  Watch forces update as you drag mass or angles.
                </p>
              </div>
            </div>
          </div>
        </div>

      </section>
    </div>
  )
}
