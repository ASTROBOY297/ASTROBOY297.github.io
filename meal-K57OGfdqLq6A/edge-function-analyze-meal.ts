// Supabase Edge Function: analyze-meal
// Deploy this file as the `analyze-meal` function.
// Required secret: GEMINI_API_KEY
// SUPABASE_URL and SUPABASE_ANON_KEY are provided by Supabase.

import { createClient } from "jsr:@supabase/supabase-js@2";

const DAILY_LIMIT = 20;
const GEMINI_MODELS = ["gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-flash-latest"];
const ALLOWED_ORIGINS = new Set([
  "https://astroboy297.mydns.jp",
  "https://astroboy297.github.io",
]);

function corsHeaders(req: Request): HeadersInit {
  const origin = req.headers.get("origin") ?? "";
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGINS.has(origin)
      ? origin
      : "https://astroboy297.mydns.jp",
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

function json(req: Request, body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(req), "Content-Type": "application/json" },
  });
}

function todayInTokyo(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function extractJson(text: string): Record<string, unknown> {
  const cleaned = text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("AIの回答をJSONとして読み取れませんでした");
  }
}

function cleanContext(value: unknown): string {
  if (!value || typeof value !== "object") return "（プロファイル・今日の記録は未登録）";
  const v = value as Record<string, unknown>;
  const prof = (v.profile && typeof v.profile === "object")
    ? v.profile as Record<string, unknown> : null;
  const today = (v.today && typeof v.today === "object")
    ? v.today as Record<string, unknown> : null;
  const num = (x: unknown, max: number) => {
    const n = Number(x);
    return Number.isFinite(n) && n >= 0 && n <= max ? Math.round(n * 10) / 10 : null;
  };
  const lines: string[] = [];
  if (prof) {
    const sex = prof.sex === "male" ? "男性" : prof.sex === "female" ? "女性" : "その他";
    const exp = ["初心者", "中級者", "上級者"].includes(String(prof.experience))
      ? String(prof.experience) : "不明";
    lines.push(
      `プロファイル: 身長${num(prof.height_cm, 250) ?? "不明"}cm / 体重${num(prof.weight_kg, 300) ?? "不明"}kg / ${num(prof.age, 120) ?? "不明"}歳 / ${sex} / 活動レベル係数${num(prof.activity_level, 3) ?? "不明"} / 筋トレ経験${exp}`,
    );
  }
  if (today) {
    lines.push(
      `今日の記録: 摂取${num(today.calories, 20000) ?? 0}kcal / タンパク質${num(today.protein_g, 1000) ?? 0}g / 運動消費${num(today.exercise_calories, 10000) ?? 0}kcal / 運動時間${num(today.exercise_minutes, 1440) ?? 0}分`,
    );
  }
  return lines.length ? lines.join("\n") : "（プロファイル・今日の記録は未登録）";
}

function toNumber(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 10) / 10 : 0;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders(req) });
  }
  if (req.method !== "POST") {
    return json(req, { error: "POSTのみ対応しています" }, 405);
  }

  const authHeader = req.headers.get("Authorization") ?? "";
  if (!authHeader.toLowerCase().startsWith("bearer ")) {
    return json(req, { error: "ログインが必要です" }, 401);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const geminiApiKey = Deno.env.get("GEMINI_API_KEY");
  if (!supabaseUrl || !supabaseAnonKey) {
    return json(req, { error: "サーバー設定が未完了です" }, 500);
  }
  if (!geminiApiKey) {
    return json(req, { error: "Gemini APIキーが未設定です" }, 500);
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: { headers: { Authorization: authHeader } },
    auth: { persistSession: false },
  });

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();
  if (userError || !user) {
    return json(req, { error: "ログインが必要です" }, 401);
  }

  let body: { mode?: unknown; query?: unknown; question?: unknown; context?: unknown; imageBase64?: unknown; mimeType?: unknown };
  try {
    body = await req.json();
  } catch {
    return json(req, { error: "リクエスト形式が正しくありません" }, 400);
  }

  const isTextMode = body.mode === "text";
  const isConsultMode = body.mode === "consult";
  const question = typeof body.question === "string" ? body.question.trim().slice(0, 500) : "";
  const query = typeof body.query === "string" ? body.query.trim().slice(0, 200) : "";
  const imageBase64 = typeof body.imageBase64 === "string"
    ? body.imageBase64.replace(/^data:[^;]+;base64,/, "")
    : "";
  const mimeType = typeof body.mimeType === "string"
    ? body.mimeType
    : "image/jpeg";
  if (isConsultMode) {
    if (!question) {
      return json(req, { error: "質問がありません" }, 400);
    }
  } else if (isTextMode) {
    if (!query) {
      return json(req, { error: "商品名・料理名がありません" }, 400);
    }
  } else {
    if (!imageBase64) {
      return json(req, { error: "画像がありません" }, 400);
    }
    if (!["image/jpeg", "image/png", "image/webp"].includes(mimeType)) {
      return json(req, { error: "対応していない画像形式です" }, 400);
    }
    // The page resizes to about 1280px. Reject unexpectedly large payloads.
    if (imageBase64.length > 6_000_000) {
      return json(req, { error: "画像が大きすぎます" }, 413);
    }
  }

  const usageDate = todayInTokyo();
  const { data: usage, error: usageReadError } = await supabase
    .from("analysis_usage")
    .select("count")
    .eq("user_id", user.id)
    .eq("usage_date", usageDate)
    .maybeSingle();
  if (usageReadError) {
    return json(req, { error: "利用回数を確認できませんでした" }, 500);
  }
  const currentCount = Number(usage?.count ?? 0);
  if (currentCount >= DAILY_LIMIT) {
    return json(
      req,
      { error: `本日のAI利用上限（${DAILY_LIMIT}回）に達しました` },
      429,
    );
  }

  // Count before calling Gemini so repeated failures cannot bypass the cap.
  const { error: usageWriteError } = await supabase
    .from("analysis_usage")
    .upsert(
      { user_id: user.id, usage_date: usageDate, count: currentCount + 1 },
      { onConflict: "user_id,usage_date" },
    );
  if (usageWriteError) {
    return json(req, { error: "利用回数を記録できませんでした" }, 500);
  }

  const jsonShape = `{
  "name": "料理名・商品名",
  "amount": "推定量と根拠を短く（例：おにぎり1個・パッケージ表示から推定）",
  "calories": 数値（kcal）,
  "protein_g": 数値,
  "fat_g": 数値,
  "carbs_g": 数値
}`;
  const prompt = isConsultMode
    ? `
あなたはダイエット・筋トレ・栄養について、一般的な情報を日本語で分かりやすく伝えるアシスタントです。
次の質問に答えてください。
「${question}」

相談者の状況（分かる範囲）:
${cleanContext(body.context)}

守ること:
- 回答は「結論」「具体策」「注意点」の3部構成で、簡潔に（全体で600文字程度まで）。
- プロファイルや今日の記録があれば、それに合わせた具体的な数値の目安を示す。
- 医療診断・治療の助言はしない。痛み・持病・服薬・妊娠などがある場合は、医療機関や専門家へ相談するよう促す。
- 極端な食事制限、断食の強要、危険なトレーニング、サプリメントの過剰摂取などは勧めない。
- ダイエットは緩やかなペース（週0.25〜0.5kg程度）を基本とし、タンパク質や睡眠にも触れる。
- 分からないことは断定せず、一般的な目安であることを伝える。
- プレーンテキストのみで返す（Markdown記号やHTMLは使わない。見出しは「■結論」のような形でよい）。
`.trim()
    : isTextMode
    ? `
あなたは食事の栄養を推定するアシスタントです。
次の商品名・料理名について、一般的な栄養を日本語で推定してください。
「${query}」
コンビニや市販の商品名であれば、その商品の一般的な1個・1食分の値を優先してください。
分量の指定がなければ一般的な一人前・1個分としてください。
説明文は書かず、次のキーだけを持つJSONオブジェクトを返してください。
${jsonShape}
分からない場合は name を「判定できません」とし、数値はすべて0にしてください。
`.trim()
    : `
あなたは食事写真から栄養を推定するアシスタントです。
写真に写っている食事全体について、日本語で推定してください。
パッケージやラベルの文字（商品名・内容量・価格・栄養表示など）が読める場合は必ず読み取り、商品名が分かればそれを name に入れてください。栄養表示が読めればその値を優先してください。
複数品目が写っている場合は、すべて合計した値を返してください。
分量は一般的な一人前を基準にし、見えない調味料や油も常識的な範囲で含めてください。
推定の根拠（何を何個と見たか）を amount に短く書いてください。
説明文は書かず、次のキーだけを持つJSONオブジェクトを返してください。
${jsonShape}
食事が写っていない場合は name を「判定できません」とし、数値はすべて0にしてください。
`.trim();

  const parts: Array<Record<string, unknown>> = [{ text: prompt }];
  if (!isTextMode && !isConsultMode) {
    parts.push({ inlineData: { mimeType, data: imageBase64 } });
  }

  let geminiResponse: Response | null = null;
  let lastStatus = 0;
  let lastDetail = "";
  for (const model of GEMINI_MODELS) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": geminiApiKey,
          },
          body: JSON.stringify({
            contents: [{ parts }],
            generationConfig: isConsultMode
              ? { temperature: 0.4, maxOutputTokens: 1200 }
              : { temperature: 0.2, responseMimeType: "application/json" },
          }),
        },
      );
      if (res.ok) { geminiResponse = res; break; }
      lastStatus = res.status;
      try {
        const errorBody = await res.json();
        lastDetail = errorBody?.error?.message ?? "";
      } catch { lastDetail = ""; }
      console.error("Gemini error", model, lastStatus, lastDetail);
      // Auth/permission errors will fail for every model; stop early.
      if (lastStatus === 401 || lastStatus === 403) break;
    } catch (error) {
      console.error("Gemini fetch error", model, String(error));
    }
  }
  if (!geminiResponse) {
    if (lastStatus === 429) {
      return json(req, { error: "本日のAI枠を使い切りました。明日また試してください" }, 429);
    }
    return json(req, { error: isConsultMode ? "回答を作成できませんでした。時間をおいて試してください" : "AI解析に失敗しました。時間をおいて試すか、手入力してください" }, 502);
  }

  const gemini = await geminiResponse.json();
  const text = gemini?.candidates?.[0]?.content?.parts
    ?.map((part: { text?: string }) => part.text ?? "")
    .join("")
    .trim();
  if (!text) {
    return json(req, { error: isConsultMode ? "回答が空でした" : "AI解析結果が空でした" }, 502);
  }

  if (isConsultMode) {
    return json(req, {
      answer: text.slice(0, 4000),
      remainingToday: Math.max(0, DAILY_LIMIT - currentCount - 1),
    });
  }

  try {
    const parsed = extractJson(text);
    return json(req, {
      name: String(parsed.name ?? "食事"),
      amount: String(parsed.amount ?? ""),
      calories: Math.round(toNumber(parsed.calories)),
      protein_g: toNumber(parsed.protein_g),
      fat_g: toNumber(parsed.fat_g),
      carbs_g: toNumber(parsed.carbs_g),
      remainingToday: Math.max(0, DAILY_LIMIT - currentCount - 1),
    });
  } catch (error) {
    console.error("Gemini JSON parse error", error);
    return json(req, { error: "AI解析結果を読み取れませんでした" }, 502);
  }
});
