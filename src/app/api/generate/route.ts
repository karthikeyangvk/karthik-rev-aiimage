import { NextResponse } from "next/server";
import Replicate from "replicate";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();
    if (!prompt) return NextResponse.json({ error: "No prompt provided" }, { status: 400 });

    const apiKey = process.env.REPLICATE_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "Missing API Key" }, { status: 500 });

    const replicate = new Replicate({ auth: apiKey });

    const output: any = await replicate.run(
      "google-deepmind/imagen-2:latest",
      {
        input: {
          prompt: prompt,
          negative_prompt: "blurry, low quality, distorted, disfigured, text, watermark",
          num_outputs: 1,
          num_inference_steps: 50,
          guidance_scale: 7.5,
          width: 1024,
          height: 1024,
          seed: Math.floor(Math.random() * 1000000).toString(),
          apply_watermark: true,
          output_format: "webp"
        }
      }
    );

    const image = output?.[0];
    if (!image) return NextResponse.json({ error: "No image returned" }, { status: 500 });

    return NextResponse.json({ image });

  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
