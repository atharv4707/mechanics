import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/mode-toggle"
import { LayoutDashboard, GraduationCap, LogIn } from "lucide-react"
import { auth } from "@/lib/auth" // We will setup this later, but for now assuming it exists or handled

export async function Navbar() {
    // const session = await auth() // Commented out until auth is ready

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center">
                <div className="mr-4 hidden md:flex">
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                        <span className="hidden font-bold sm:inline-block">
                            MechViz
                        </span>
                    </Link>
                    <nav className="flex items-center gap-6 text-sm">
                        <Link
                            href="/learn"
                            className="transition-colors hover:text-foreground/80 text-foreground/60"
                        >
                            Learn
                        </Link>
                        <Link
                            href="/solve"
                            className="transition-colors hover:text-foreground/80 text-foreground/60"
                        >
                            Solve
                        </Link>
                    </nav>
                </div>
                <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                    <div className="w-full flex-1 md:w-auto md:flex-none">
                        {/* Search or other items */}
                    </div>
                    <nav className="flex items-center gap-2">
                        <Link href="/dashboard">
                            <Button variant="ghost" size="sm">
                                <LayoutDashboard className="mr-2 h-4 w-4" />
                                Dashboard
                            </Button>
                        </Link>
                        <Link href="/auth/signin">
                            <Button size="sm">
                                <LogIn className="mr-2 h-4 w-4" />
                                Sign In
                            </Button>
                        </Link>
                        <ModeToggle />
                    </nav>
                </div>
            </div>
        </header>
    )
}
