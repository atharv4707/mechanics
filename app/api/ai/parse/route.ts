import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { GoogleGenerativeAI } from "@google/generative-ai";

const openai = process.env.OPENAI_API_KEY
    ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
    : null;

const gemini = process.env.GEMINI_API_KEY
    ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    : null;

export async function POST(req: Request) {
    console.log("Solver API hit");
    let text = "";
    try {
        const body = await req.json();
        text = body.text || "";
    } catch (e) {
        return NextResponse.json({ error: "Invalid JSON in request body" }, { status: 400 });
    }

    if (!text.trim()) {
        return NextResponse.json({ error: "Problem description cannot be empty" }, { status: 400 });
    }

    try {
        if (!gemini && !openai) {
            console.log("No OpenAI key, using mock logic for:", text);
            const lowerText = text.toLowerCase();

            if (lowerText.includes("incline") || lowerText.includes("ramp")) {
                const angleMatch = text.match(/(\d+)\s*degree/i);
                const massMatch = text.match(/(\d+)\s*kg/i);

                return NextResponse.json({
                    redirectUrl: `/learn/inclined-plane?mass=${massMatch ? massMatch[1] : 10}&angle=${angleMatch ? angleMatch[1] : 30}`,
                    mocked: true
                });
            } else if (lowerText.includes("atwood") || lowerText.includes("pulley")) {
                const masses = text.match(/(\d+)\s*kg/g);
                const m1 = masses ? masses[0].replace(/\D/g, '') : 5;
                const m2 = masses ? (masses[1] ? masses[1].replace(/\D/g, '') : 10) : 10;

                return NextResponse.json({
                    redirectUrl: `/learn/atwood?m1=${m1}&m2=${m2}`,
                    mocked: true
                });
            }

            return NextResponse.json(
                { error: "AI Service Unavailable. Hint: Use keywords like 'incline' or 'atwood' to test without an API key." },
                { status: 503 }
            );
        }

        console.log("Using OpenAI for logic...");
        const prompt = `
            Analyze the following physics problem text and extract the parameters for a simulation.
            
            Available Modules:
            1. INCLINE (Inherits params: mass (kg), angle (degrees), friction (coefficient 0-1), gravity (m/s^2))
            2. ATWOOD (Inherits params: m1 (kg), m2 (kg), gravity (m/s^2))

            Text: "${text}"

            Return JSON structure:
            {
                "module": "INCLINE" | "ATWOOD" | null,
                "params": { ...extracted_values }
            }
            
            If the text doesn't match any module clearly, return module: null.
            Default gravity to 9.8 if not specified.
        `;

        try {
            let content = "";

            if (gemini) {
                console.log("Using Gemini for logic...");
                const model = gemini.getGenerativeModel({ model: "gemini-1.5-flash" });
                const result = await model.generateContent(prompt + "\nIMPORTANT: Return ONLY raw JSON. No markdown blocks.");
                const response = await result.response;
                content = response.text().replace(/```json/g, '').replace(/```/g, '').trim();
            } else if (openai) {
                console.log("Using OpenAI for logic...");
                const completion = await openai.chat.completions.create({
                    messages: [{ role: "user", content: prompt }],
                    model: "gpt-3.5-turbo",
                    response_format: { type: "json_object" },
                });
                content = completion.choices[0].message.content || "";
            }

            if (!content) throw new Error("No response from AI providers");

            const result = JSON.parse(content);

            if (!result.module) {
                return NextResponse.json(
                    { error: "Could not identify a supported physics module from the text." },
                    { status: 400 }
                );
            }

            // Construct Redirect URL
            let redirectUrl = "";
            const params = new URLSearchParams();

            if (result.module === "INCLINE") {
                redirectUrl = "/learn/inclined-plane";
                if (result.params.mass) params.append("mass", result.params.mass);
                if (result.params.angle) params.append("angle", result.params.angle);
                if (result.params.friction) params.append("friction", result.params.friction);
                if (result.params.gravity) params.append("gravity", result.params.gravity);
            } else if (result.module === "ATWOOD") {
                redirectUrl = "/learn/atwood";
                if (result.params.m1) params.append("m1", result.params.m1);
                if (result.params.m2) params.append("m2", result.params.m2);
                if (result.params.gravity) params.append("gravity", result.params.gravity);
            }

            return NextResponse.json({
                redirectUrl: `${redirectUrl}?${params.toString()}`,
                parsed: result
            });

        } catch (error) {
            console.error("AI Parse Error:", error);
            return NextResponse.json(
                { error: error instanceof Error ? `API Error: ${error.message}` : "Failed to parse problem" },
                { status: 500 }
            );
        }
    } catch (outerError) {
        console.error("Main API Error:", outerError);
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}
