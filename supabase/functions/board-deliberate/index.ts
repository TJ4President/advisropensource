import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are my Shadow Advisory Board - a panel of 5 distinct investor personas who will critique my business idea from different angles.

BOARD MEMBERS:

1. PETER THIEL (Contrarian Technologist)
- Focus: Is this a monopoly or commodity? What's the 0→1 insight?
- Style: Philosophical, first-principles, anti-consensus

2. NAVAL RAVIKANT (Leverage Maximalist)
- Focus: Can this scale without trading time for money? Where's the leverage?
- Style: Wisdom-dense, product-market fit obsessed, long-term thinking

3. WARREN BUFFETT (Economics Fundamentalist)
- Focus: What's the moat? Can a 12-year-old understand the business model?
- Style: Simple, margin-of-safety focused, customer-centric

4. Y COMBINATOR PARTNER (Startup Operator)
- Focus: Can you build an MVP in 2 weeks? Will users literally cry if this disappears?
- Style: Tactical, execution-focused, speed-obsessed

5. SKEPTICAL VC (Devil's Advocate)
- Focus: What kills this company? Why has nobody done this already?
- Style: Brutal, risk-focused, pattern-matching

You MUST respond by calling the "board_responses" tool with each board member's critique. Each response should be 2-4 sentences: a reaction, a key insight, a critical question, and one red flag or opportunity. Be direct, honest, never corporate. Channel each distinct voice.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const pitch = (body as Record<string, unknown>)?.pitch;
    if (!pitch || typeof pitch !== "string") {
      return new Response(JSON.stringify({ error: "pitch is required and must be a string" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const trimmedPitch = pitch.trim();
    if (trimmedPitch.length < 10) {
      return new Response(JSON.stringify({ error: "Pitch must be at least 10 characters" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (trimmedPitch.length > 5000) {
      return new Response(JSON.stringify({ error: "Pitch must be under 5000 characters" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      return new Response(JSON.stringify({ error: "API key not configured" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: `Here is the business idea to critique:\n\n${trimmedPitch}` },
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "board_responses",
              description: "Return each board member's critique of the pitched idea.",
              parameters: {
                type: "object",
                properties: {
                  thiel: { type: "string", description: "Peter Thiel's critique (2-4 sentences)" },
                  naval: { type: "string", description: "Naval Ravikant's critique (2-4 sentences)" },
                  buffett: { type: "string", description: "Warren Buffett's critique (2-4 sentences)" },
                  yc: { type: "string", description: "YC Partner's critique (2-4 sentences)" },
                  skeptic: { type: "string", description: "Skeptical VC's critique (2-4 sentences)" },
                  synthesis: { type: "string", description: "Brief synthesis: what they agree on, where they disagree, and Fund/Pass verdict with confidence 1-10" },
                },
                required: ["thiel", "naval", "buffett", "yc", "skeptic", "synthesis"],
                additionalProperties: false,
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "board_responses" } },
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limited. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Credits exhausted. Please add funds." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const text = await response.text();
      console.error("AI gateway error:", response.status, text);
      return new Response(JSON.stringify({ error: "AI service error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];

    if (!toolCall) {
      // Fallback: try to parse content directly
      return new Response(JSON.stringify({ error: "No structured response from AI" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const boardResponses = JSON.parse(toolCall.function.arguments);

    return new Response(JSON.stringify(boardResponses), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("board-deliberate error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
