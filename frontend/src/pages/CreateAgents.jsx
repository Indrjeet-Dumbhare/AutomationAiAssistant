
import { ArrowLeft,Plus, Bot, Workflow, Check, Wrench, BookOpen, Sparkles } from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

// Dummy tools for now
const availableTools = [
  {
    id: "web-search",
    name: "Web Search",
    description: "Search the internet for relevant information."
  },
  {
    id: "weather",
    name: "Weather",
    description: "Get current weather and forecasts."
  },
  {
    id: "calculator",
    name: "Calculator",
    description: "Perform mathematical calculations."
  },
  {
    id: "email",
    name: "Email",
    description: "Read and send emails."
  },
  {
    id: "calendar",
    name: "Calendar",
    description: "Manage events and schedules."
  },
  {
    id: "code",
    name: "Code Execution",
    description: "Execute code and solve programming tasks."
  }
]

function CreateAgents() {

  const [agentName, setAgentName] = useState("")
  const [description, setDescription] = useState("")
  const [instructions, setInstructions] = useState("")
  const [knowledgeBase, setKnowledgeBase] = useState("")
  const [selectedTools, setSelectedTools] = useState([])

  const toggleTool = (id) => {
    setSelectedTools(prev =>
      prev.includes(id)
        ? prev.filter(tool => tool !== id)
        : [...prev, id]
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const agentData = {
      name: agentName,
      description,
      instructions,
      tools: selectedTools,
      knowledgeBase
    }

    console.log(agentData)
  }

  const sectionClass =
    "rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"

  const labelClass =
    "mb-2 block text-sm font-medium text-zinc-200"

  const inputClass =
    "border-white/10 bg-white/[0.04] text-white placeholder:text-zinc-600 focus-visible:ring-white/20"

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-radial-[at_50%_20%] from-zinc-800 via-slate-950 to-black text-white">

      {/* Header */}
      <header className="z-30 flex h-16 shrink-0 items-center justify-between border-b border-white/5 px-4 sm:px-6">

        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-white text-zinc-900">
            <Workflow size={17} />
          </span>
          <span className="text-sm font-medium tracking-tight">
            Automate
          </span>
        </Link>

        <Link
          to="/"
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft size={16} />
          <span>Back to chat</span>
        </Link>

      </header>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-2xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14">

          {/* Page heading */}
          <div className="mb-9">
            <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-white text-zinc-900 shadow-[0_10px_40px_rgba(255,255,255,0.12)]">
              <Bot size={24} />
            </div>

            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Create an agent
            </h1>

            <p className="mt-2 text-sm text-zinc-500">
              Configure your AI agent and define what it can do.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Basic Details */}
            <section className={sectionClass}>

              <div className="mb-5">
                <h2 className="flex items-center gap-2 text-base font-medium">
                  <Sparkles size={17} className="text-zinc-400" />
                  Basic Details
                </h2>
                <p className="mt-1 text-xs text-zinc-500">
                  Give your agent an identity.
                </p>
              </div>

              <div className="space-y-4">

                <div>
                  <label htmlFor="agent-name" className={labelClass}>
                    Agent Name <span className="text-red-400">*</span>
                  </label>

                  <Input
                    id="agent-name"
                    placeholder="e.g. Research Assistant"
                    maxLength={100}
                    required
                    value={agentName}
                    onChange={e => setAgentName(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="description" className={labelClass}>
                    Description
                  </label>

                  <Textarea
                    id="description"
                    placeholder="What is this agent designed to do?"
                    maxLength={300}
                    rows={3}
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    className={`${inputClass} resize-none`}
                  />
                </div>

              </div>
            </section>

            {/* Instructions */}
            <section className={sectionClass}>

              <div className="mb-5">
                <h2 className="flex items-center gap-2 text-base font-medium">
                  <Bot size={17} className="text-zinc-400" />
                  Instructions
                </h2>
                <p className="mt-1 text-xs text-zinc-500">
                  Define your agent's behavior and personality.
                </p>
              </div>

              <div>
                <label htmlFor="instructions" className={labelClass}>
                  System Instructions <span className="text-red-400">*</span>
                </label>

                <Textarea
                  id="instructions"
                  placeholder="You are a helpful research assistant. Your job is to..."
                  rows={7}
                  required
                  value={instructions}
                  onChange={e => setInstructions(e.target.value)}
                  className={`${inputClass} min-h-40 resize-y`}
                />

                <p className="mt-2 text-xs text-zinc-600">
                  Describe the agent's role, objectives, rules and limitations.
                </p>
              </div>

            </section>

            {/* Tools */}
            <section className={sectionClass}>

              <div className="mb-5">
                <h2 className="flex items-center gap-2 text-base font-medium">
                  <Wrench size={17} className="text-zinc-400" />
                  Tools
                </h2>
                <p className="mt-1 text-xs text-zinc-500">
                  Select the tools your agent is allowed to use.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">

                {availableTools.map(tool => {
                  const isSelected = selectedTools.includes(tool.id)

                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => toggleTool(tool.id)}
                      className={`group relative flex items-start gap-3 rounded-xl border p-4 text-left transition
                        ${isSelected
                          ? "border-white/30 bg-white/[0.09]"
                          : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]"
                        }`}
                    >

                      <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border transition
                        ${isSelected
                          ? "border-white bg-white text-zinc-900"
                          : "border-zinc-600 bg-transparent"
                        }`}
                      >
                        {isSelected && <Check size={13} strokeWidth={3} />}
                      </span>

                      <div className="min-w-0">
                        <p className="text-sm font-medium text-zinc-200">
                          {tool.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                          {tool.description}
                        </p>
                      </div>

                    </button>
                  )
                })}

              </div>

              <p className="mt-4 text-xs text-zinc-500">
                {selectedTools.length} tools selected
              </p>

            </section>

            {/* Knowledge Base */}
            <section className={sectionClass}>

              <div className="mb-5">
                <h2 className="flex items-center gap-2 text-base font-medium">
                  <BookOpen size={17} className="text-zinc-400" />
                  Knowledge Base
                  <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-zinc-500">
                    Optional
                  </span>
                </h2>

                <p className="mt-1 text-xs text-zinc-500">
                  Provide additional context or knowledge for your agent.
                </p>
              </div>

              <div>
                <label htmlFor="knowledge-base" className={labelClass}>
                  Knowledge / Context
                </label>

                <Textarea
                  id="knowledge-base"
                  placeholder="Add relevant information, reference material, FAQs or domain-specific context..."
                  rows={6}
                  value={knowledgeBase}
                  onChange={e => setKnowledgeBase(e.target.value)}
                  className={`${inputClass} min-h-36 resize-y`}
                />

                <p className="mt-2 text-xs text-zinc-600">
                  You can integrate document uploads and RAG retrieval here later.
                </p>
              </div>

            </section>

            {/* Submit */}
            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">

              <Button
                type="button"
                variant="outline"
                className="border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white"
                onClick={() => window.history.back()}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                className="bg-white text-zinc-900 hover:bg-zinc-200"
              >
                <Plus size={17} />
                Create Agent
              </Button>

            </div>

          </form>

        </div>
      </main>

    </div>
  )
}

export default CreateAgents
