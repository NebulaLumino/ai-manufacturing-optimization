"use client";
import { useState } from "react";

const SYSTEM_PROMPT = `You are an AI manufacturing process optimization expert specializing in lean production, Six Sigma, and process improvement methodologies. Generate detailed, actionable manufacturing optimization plans in markdown format.

Include these sections when relevant:
- **Process Overview**
- **Current State Analysis** (bottlenecks, waste, inefficiencies)
- **Lean Improvement Recommendations** (5S, Kanban, TPM, Poka-Yoke)
- **Six Sigma / DMAIC Action Items**
- **Key Performance Indicators (KPIs)** to monitor
- **Implementation Timeline**
- **Expected ROI & Cost Savings**
- **Risk Mitigation**

Be specific with numbers, timelines, and actionable steps.`;

const MODEL = "deepseek-chat";
const ACCENT = "blue";

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

export default function ManufacturingOptimizer() {
  const [industry, setIndustry] = useState("");
  const [processType, setProcessType] = useState("");
  const [currentIssues, setCurrentIssues] = useState("");
  const [productionVolume, setProductionVolume] = useState("");
  const [goal, setGoal] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const run = async () => {
    if (!industry || !processType) {
      setError("Please fill in Industry and Process Type.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY ?? ""}`,
        },
        body: JSON.stringify({
          model: MODEL,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            {
              role: "user",
              content: `Industry: ${industry}\nProcess Type: ${processType}\nCurrent Issues: ${currentIssues}\nProduction Volume: ${productionVolume}\nOptimization Goal: ${goal}\n\nGenerate a comprehensive manufacturing process optimization and lean production plan.`,
            },
          ],
          temperature: 0.7,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setOutput(data.choices?.[0]?.message?.content ?? "No output.");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const inputCls = `w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-${ACCENT}-500 focus:border-transparent transition`;
  const labelCls = `block text-sm font-medium text-gray-300 mb-1`;

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10">
          <h1 className={`text-3xl font-bold text-${ACCENT}-400 mb-2`}>
            🏭 AI Manufacturing Process Optimizer
          </h1>
          <p className="text-gray-400">
            Generate lean production plans, Six Sigma recommendations, and process improvement roadmaps.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section className="space-y-5">
            <div>
              <label className={labelCls}>Industry *</label>
              <select
                className={inputCls}
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
              >
                <option value="">Select industry</option>
                <option value="Automotive">Automotive</option>
                <option value="Electronics">Electronics / Semiconductors</option>
                <option value="Pharmaceuticals">Pharmaceuticals</option>
                <option value="Food & Beverage">Food & Beverage</option>
                <option value="Textiles">Textiles / Apparel</option>
                <option value="Metalworks">Metalworks / Machining</option>
                <option value="Chemicals">Chemicals</option>
                <option value="Plastics">Plastics / Polymers</option>
                <option value="Aerospace">Aerospace</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className={labelCls}>Process Type *</label>
              <select
                className={inputCls}
                value={processType}
                onChange={(e) => setProcessType(e.target.value)}
              >
                <option value="">Select process type</option>
                <option value="Assembly Line">Assembly Line</option>
                <option value="Batch Production">Batch Production</option>
                <option value="Continuous Flow">Continuous Flow</option>
                <option value="Job Shop">Job Shop / Custom</option>
                <option value="Lean Cell">Lean Cell</option>
                <option value="Automation Integration">Automation Integration</option>
              </select>
            </div>

            <div>
              <label className={labelCls}>Current Issues / Pain Points</label>
              <textarea
                className={inputCls + " h-24 resize-none"}
                placeholder="e.g. High defect rate, long changeover times, excess inventory..."
                value={currentIssues}
                onChange={(e) => setCurrentIssues(e.target.value)}
              />
            </div>

            <div>
              <label className={labelCls}>Production Volume</label>
              <input
                type="text"
                className={inputCls}
                placeholder="e.g. 10,000 units/month"
                value={productionVolume}
                onChange={(e) => setProductionVolume(e.target.value)}
              />
            </div>

            <div>
              <label className={labelCls}>Optimization Goal</label>
              <select
                className={inputCls}
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
              >
                <option value="">Select primary goal</option>
                <option value="Reduce waste">Reduce Waste (Lean)</option>
                <option value="Improve quality">Improve Quality (Six Sigma)</option>
                <option value="Increase throughput">Increase Throughput</option>
                <option value="Reduce costs">Reduce Costs</option>
                <option value="Shorten lead time">Shorten Lead Time</option>
                <option value="All of the above">All of the Above</option>
              </select>
            </div>

            {error && (
              <div className="bg-red-900/30 border border-red-700 rounded-lg p-3 text-red-300 text-sm">
                {error}
              </div>
            )}

            <button
              onClick={run}
              disabled={loading}
              className={cn(
                "w-full py-3 rounded-lg font-semibold text-white transition",
                `bg-${ACCENT}-600 hover:bg-${ACCENT}-500`,
                "disabled:opacity-50 disabled:cursor-not-allowed"
              )}
            >
              {loading ? "⚙️ Generating..." : `🚀 Generate Optimization Plan`}
            </button>
          </section>

          <section className="bg-gray-900/60 border border-gray-700 rounded-xl p-6">
            <h2 className={`text-lg font-semibold text-${ACCENT}-300 mb-4`}>
              📋 Optimization Plan
            </h2>
            {output ? (
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">
                {output}
              </div>
            ) : (
              <p className="text-gray-500 italic">
                Fill in the form and click generate to see your manufacturing optimization plan.
              </p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
