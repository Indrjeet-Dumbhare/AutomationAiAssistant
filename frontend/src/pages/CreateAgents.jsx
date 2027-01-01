
import { ArrowLeft, Bot, Workflow, Check } from 'lucide-react'
import React, { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { createAgent } from '../../features/agent.js'


const containerStyle =
  "rounded-[26px] border border-white/10 bg-zinc-600/15 p-6 sm:p-8 shadow-xl space-y-8"

const sectionStyle = "space-y-5"

const labelStyle =
  "block text-sm font-medium text-zinc-200"

const fieldStyle =
  "w-full rounded-2xl border border-white/10 bg-[#2b2c30]/60 text-base text-white placeholder:text-zinc-500 focus-visible:border-white/20 focus-visible:bg-[#2b2c30]/60 focus-visible:ring-0"

const toolStyle =
  "flex items-start gap-3 rounded-xl border p-4 text-left transition-all"

const buttonStyle = "h-11 rounded-xl"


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
  const [instructions, setInstructions] = useState("")
  const [knowledgeBase, setKnowledgeBase] = useState("")
  const [selectedTools, setSelectedTools] = useState([])
  const [error,setError] = useState("")
  const [loading,setLoading] = useState(false)
  const navigate = useNavigate();

  // Toggle tool selection
  const toggleTool = (id) => {
    setSelectedTools(prev =>
      prev.includes(id)
        ? prev.filter(tool => tool !== id)
        : [...prev, id]
    )
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
      try {
            const agentData = {
              name: agentName.trim(),
              knowledgeBase: knowledgeBase.trim(),
              instructions: instructions.trim(),
              tools: selectedTools
            }
      const data = await createAgent(agentData);

      console.log("Agent Data:", data)
      setLoading(false)

      navigate("/agents")

    } catch (error) {
      console.log(error)
      setError(error.message);
      setLoading(false)
    }

  }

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
          Back to chat
        </Link>

      </header>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">

        <div className="mx-auto w-full max-w-3xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14">

          {/* Heading */}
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

          {/* Form */}
          <form onSubmit={handleSubmit}>

            <div className={containerStyle}>

              {/* Agent Name */}
              <div className={sectionStyle}>

                <label htmlFor="agent-name" className={labelStyle}>
                  Agent Name
                </label>

                <Input
                  id="agent-name"
                  placeholder="e.g. Research Assistant"
                  required
                  maxLength={100}
                  value={agentName}
                  onChange={e => setAgentName(e.target.value)}
                  className={`${fieldStyle} h-15 px-4`}
                />

              </div>

              {/* Instructions */}
              <div className={sectionStyle}>

                <label htmlFor="instructions" className={labelStyle}>
                  Instructions
                </label>

                <Input
                  id="instructions"
                  placeholder="Define what your agent should do..."
                  required
                  value={instructions}
                  onChange={e => setInstructions(e.target.value)}
                  className={`${fieldStyle} h-15 px-4`}
                />

              </div>

              {/* Knowledge Base */}
              <div className={sectionStyle}>

                <label htmlFor="knowledge-base" className={labelStyle}>
                  Knowledge Base
                </label>

                <Textarea
                  id="knowledge-base"
                  placeholder="Add relevant information, reference material or context for your agent..."
                  rows={6}
                  value={knowledgeBase}
                  onChange={e => setKnowledgeBase(e.target.value)}
                  className={`${fieldStyle} min-h-56.25 resize-y p-4 leading-relaxed`}
                />

              </div>

              {/* Tools */}
              <div className={sectionStyle}>

                <div>
                  <label className={labelStyle}>
                    Tools
                  </label>

                  <p className="mt-2 text-sm text-zinc-500">
                    Select the capabilities available to your agent.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                  {availableTools.map(tool => {

                    const selected = selectedTools.includes(tool.id)

                    return (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() => toggleTool(tool.id)}
                        aria-pressed={selected}
                        className={`${toolStyle} ${
                          selected
                            ? "border-white/30 bg-white/10"
                            : "border-white/10 bg-[#25262a]/60 hover:border-white/20 hover:bg-white/5"
                        }`}
                      >

                        <div
                          className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded border ${
                            selected
                              ? "border-white bg-white"
                              : "border-zinc-600"
                          }`}
                        >
                          {selected && (
                            <Check size={12} className="text-black" />
                          )}
                        </div>

                        <div>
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

                <p className="text-xs text-zinc-500">
                  {selectedTools.length} tools selected
                </p>

              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-white/10 pt-6 sm:flex-row sm:justify-end">

                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>{
                     window.history.back()
                     e.preventDefault();
                  }}
                  className={`${buttonStyle} border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white`}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  className={`${buttonStyle} bg-white px-6 font-medium text-black hover:bg-zinc-200`}
                >
                  {loading?"Creating...":"Create Agent"}
                </Button>

              </div>
              
              {error && <p className="text-red-500">{error}</p>}

            </div>

          </form>

        </div>

      </main>

    </div>
  )
}

export default CreateAgents
