import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { message, conversationHistory = [] } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required and must be a string" },
        { status: 400 }
      );
    }

    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;

    if (!n8nWebhookUrl) {
      return NextResponse.json(
        { error: "N8N webhook URL is not configured. Please set N8N_WEBHOOK_URL in your environment variables." },
        { status: 500 }
      );
    }

    // Call n8n webhook with the message and conversation history
    const response = await fetch(n8nWebhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        conversationHistory,
      }),
    });

    if (!response.ok) {
      throw new Error(`n8n webhook error! status: ${response.status}`);
    }

    const data = await response.json();

    // Expected n8n response format with structured outputs:
    // {
    //   response: string,
    //   sentiment: "positive" | "neutral" | "negative",
    //   intent: string,
    //   confidence: number,
    //   suggested_actions: string[],
    //   metadata: {
    //     topic: string,
    //     complexity: "simple" | "moderate" | "complex",
    //     requires_followup: boolean
    //   }
    // }

    return NextResponse.json({
      success: true,
      data: data,
    });

  } catch (error: any) {
    console.error("n8n Webhook Error:", error);

    return NextResponse.json(
      { error: error.message || "An error occurred while processing your request" },
      { status: 500 }
    );
  }
}
