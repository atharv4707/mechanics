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
    try {
        const { moduleType, params } = await req.json();

        if (!gemini && !openai) {
            // Enhanced fallback with mock data for common modules
            let mockResult = {
                explanation: "This is a demonstration explanation because no OpenAI API key is configured.",
                steps: [
                    "Identify the forces acting on the system (Gravity, Normal, Friction).",
                    "Resolve forces into components parallel and perpendicular to the motion.",
                    "Apply Newton's Second Law: F_net = ma.",
                    "Solve for the unknown variable (Acceleration or Tension)."
                ],
                commonMistakes: ["Forgetting to convert units", "Sign errors in vector components"]
            };

            if (moduleType === "INCLINE") {
                mockResult.explanation = "On an inclined plane, the component of gravity pulling the object down is mg*sin(θ).";
                mockResult.steps.push(`For your ${params.mass}kg mass at ${params.angle}°, the parallel force is approximately ${(params.mass * 9.8 * Math.sin(params.angle * Math.PI / 180)).toFixed(1)} N.`);
            }

            return NextResponse.json(mockResult);
        }

        const prompt = `
      You are a physics tutor. Explain the following mechanics problem step-by-step.
      Module: ${moduleType}
      Parameters: ${JSON.stringify(params)}
      
      Return a JSON object with:
      - explanation (string): Brief conceptual explanation.
      - steps (array of strings): Numbered steps to solve it with values substituted.
      - commonMistakes (array of strings): 2-3 common pitfalls.
      
      Keep it compatible with high school/college physics.
    `;

        let content = "";

        if (gemini) {
            console.log("Using Gemini for explanation...");
            const model = gemini.getGenerativeModel({ model: "gemini-1.5-flash" });
            const result = await model.generateContent(prompt + "\nIMPORTANT: Return ONLY raw JSON. No markdown blocks.");
            const response = await result.response;
            content = response.text().replace(/```json/g, '').replace(/```/g, '').trim();
        } else if (openai) {
            console.log("Using OpenAI for explanation...");
            const completion = await openai.chat.completions.create({
                messages: [{ role: "user", content: prompt }],
                model: "gpt-3.5-turbo",
                response_format: { type: "json_object" },
            });
            content = completion.choices[0].message.content || "";
        }

        if (!content) throw new Error("No response from AI providers");

        const result = JSON.parse(content);
        return NextResponse.json(result);
    } catch (error) {
        console.error("AI Error:", error);
        return NextResponse.json(
            { error: "Failed to generate explanation" },
            { status: 500 }
        );
    }
}
