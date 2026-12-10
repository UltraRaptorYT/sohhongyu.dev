"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const prompts = [
  { question: "What if ideas had a home?", answer: "A little space to collect the messy thoughts before they become something bigger." },
  { question: "What should I make next?", answer: "Start with something that makes you curious. It does not have to be perfect yet." },
  { question: "What makes an idea magic?", answer: "A little imagination, a little tinkering, and someone to share it with." },
];

export function MiniNotebook() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="mini-notebook-layout">
      <div className="mini-notebook-intro">
        <span className="mini-notebook-label">A LITTLE EXPERIMENT / 01</span>
        <h3>Open a page.<br /><em>Follow a thought.</em></h3>
        <p>A tiny paper playground inspired by Enchanted Notebook, where ideas and doodles come to life.</p>
        <Link href="/projects?project=notebook" className="mini-notebook-link">Explore the project <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className="mini-notebook" aria-label="Mini notebook">
        <span className="mini-notebook-tape" aria-hidden="true" />
        <div className="mini-notebook-page">
          <div className="mini-notebook-top"><span>THE IDEA BOOK</span><span>PAGE 01</span></div>
          <div className="mini-notebook-heading"><Sparkles aria-hidden="true" /><span>A little room for<br /><strong>big ideas.</strong></span></div>
          <p className="mini-notebook-instruction">Pick a thought to see where it goes:</p>
          <div className="mini-notebook-prompts" aria-label="Choose a thought">
            {prompts.map((prompt, index) => <Button key={prompt.question} type="button" variant="outline" aria-pressed={selected === index} onClick={() => setSelected(index)}>{prompt.question}</Button>)}
          </div>
          <div className="mini-notebook-answer" aria-live="polite">
            {selected === null ? <span>psst... choose one above ↑</span> : <><span>A NOTE FOR YOU</span><p>{prompts[selected].answer}</p></>}
          </div>
          <span className="mini-notebook-foot">A SMALL IDEA CAN GO A LONG WAY <span aria-hidden="true">✦</span></span>
        </div>
      </div>
    </div>
  );
}
