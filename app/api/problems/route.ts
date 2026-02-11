import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth"; // We'll implement auth config next

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { moduleType, params } = body;

        // Auth check (mocked for now if auth not ready)
        // const session = await auth();
        // if (!session?.user) return new NextResponse("Unauthorized", { status: 401 });

        // Mock User ID for demo if not authenticated
        const userId = "demo-user-id";

        // Try to save to DB
        try {
            const problem = await prisma.savedProblem.create({
                data: {
                    userId,
                    moduleType,
                    params,
                },
            });
            return NextResponse.json(problem);
        } catch (dbError) {
            console.warn("Database save failed (expected if no DB connection):", dbError);
            // Return a mock success so UI doesn't break in demo mode
            return NextResponse.json({
                id: "mock-id-" + Date.now(),
                moduleType,
                params,
                createdAt: new Date().toISOString()
            });
        }

    } catch (error) {
        return new NextResponse("Internal Error", { status: 500 });
    }
}

export async function GET(req: Request) {
    // Return mock data
    return NextResponse.json([
        {
            id: "1",
            moduleType: "INCLINE",
            params: { mass: 10, angle: 30 },
            createdAt: new Date().toISOString()
        }
    ]);
}
