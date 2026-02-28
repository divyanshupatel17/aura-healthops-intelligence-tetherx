"use client";

import React, { useState, useEffect } from "react";
import { Brain, Key, CheckCircle, XCircle, Zap, ExternalLink } from "lucide-react";
import { getApiKey, setApiKey, hasApiKey } from "@/lib/ai";

export default function AISettings() {
  const [key, setKey] = useState("");
  const [saved, setSaved] = useState(false);
  const [connected, setConnected] = useState(false);
  const [testing, setTesting] = useState(false);

  useEffect(() => {
    const existing = getApiKey();
    if (existing) {
      setKey(existing);
      setConnected(true);
    }
  }, []);

  const handleSave = () => {
    setApiKey(key);
    setSaved(true);
    setConnected(key.length > 0);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleTest = async () => {
    if (!key) return;
    setTesting(true);
    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [{ role: "user", content: "Say OK" }],
          max_tokens: 5,
        }),
      });
      if (res.ok) {
        setConnected(true);
        setApiKey(key);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      } else {
        setConnected(false);
      }
    } catch {
      setConnected(false);
    } finally {
      setTesting(false);
    }
  };

  const handleRemove = () => {
    setKey("");
    setApiKey("");
    setConnected(false);
  };

  return (
    <div className="glass-panel-violet p-5 space-y-4 glow-violet">
      <h3 className="text-sm font-bold text-aura-text-bright flex items-center gap-2">
        <Brain className="w-4 h-4 text-aura-violet" />
        AI Configuration
      </h3>
      <p className="text-[11px] text-aura-text-dim">
        Connect a Groq API key to enable real AI-powered responses in Ask Ops chat.
        Without a key, the system uses intelligent pre-built responses.
      </p>

      {/* Status */}
      <div className={`flex items-center gap-2 p-2.5 rounded-lg ${connected ? "bg-aura-green/5 border border-aura-green/15" : "bg-white/[0.03] border border-white/[0.06]"}`}>
        {connected ? (
          <>
            <CheckCircle className="w-4 h-4 text-aura-green" />
            <span className="text-[11px] text-aura-green font-semibold">Groq AI Connected</span>
            <span className="text-[9px] text-aura-text-muted ml-auto">llama-3.3-70b-versatile</span>
          </>
        ) : (
          <>
            <XCircle className="w-4 h-4 text-aura-text-muted" />
            <span className="text-[11px] text-aura-text-dim">No API key configured — using smart fallback</span>
          </>
        )}
      </div>

      {/* API Key Input */}
      <div>
        <label className="text-[10px] text-aura-text-muted uppercase tracking-wider font-semibold block mb-1.5">
          Groq API Key
        </label>
        <div className="flex gap-2">
          <div className="flex-1 flex items-center gap-2 bg-white/[0.04] border border-aura-border-violet rounded-xl px-3 py-2">
            <Key className="w-3.5 h-3.5 text-aura-text-muted shrink-0" />
            <input
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="gsk_xxxxxxxxxxxxxxxxxxxxxxxx"
              className="flex-1 bg-transparent text-xs text-aura-text placeholder:text-aura-text-dim outline-none"
            />
          </div>
          <button
            onClick={handleTest}
            disabled={!key || testing}
            className="px-3 py-2 rounded-xl bg-aura-violet/10 text-aura-violet text-xs font-semibold border border-aura-violet/20 hover:bg-aura-violet/20 transition-all disabled:opacity-30 cursor-pointer"
          >
            {testing ? "Testing..." : "Test"}
          </button>
          <button
            onClick={handleSave}
            disabled={!key}
            className="px-3 py-2 rounded-xl bg-aura-cyan/10 text-aura-cyan text-xs font-semibold border border-aura-cyan/20 hover:bg-aura-cyan/20 transition-all disabled:opacity-30 cursor-pointer"
          >
            {saved ? "Saved ✓" : "Save"}
          </button>
        </div>
        {connected && (
          <button onClick={handleRemove} className="text-[10px] text-aura-red mt-1.5 hover:underline cursor-pointer">
            Remove API key
          </button>
        )}
      </div>

      {/* Get API Key Link */}
      <div className="flex items-center gap-2 p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
        <Zap className="w-3.5 h-3.5 text-aura-amber" />
        <p className="text-[10px] text-aura-text-dim flex-1">
          Get a free Groq API key at{" "}
          <a
            href="https://console.groq.com/keys"
            target="_blank"
            rel="noopener noreferrer"
            className="text-aura-cyan hover:underline inline-flex items-center gap-0.5"
          >
            console.groq.com <ExternalLink className="w-2.5 h-2.5 inline" />
          </a>
          {" "}— free tier supports 30 requests/min.
        </p>
      </div>
    </div>
  );
}
