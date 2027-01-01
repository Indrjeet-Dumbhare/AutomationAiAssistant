import React, { useEffect, useState } from 'react'
import { deleteAgentById, getAllAgents } from '../../features/agent.js'
import { ArrowLeft, Bot, Plus, RefreshCcw, Search, Trash, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@base-ui/react/button';
import { Input } from '@/components/ui/input.jsx';

const whiteButtonStyle = "h-10 rounded-xl bg-white px-5 text-sm font-semibold text-zinc-900 hover:bg-zinc-200 transition-colors"
const searchBoxStyle =
  "h-11 w-full rounded-xl border border-white/10 bg-zinc-800/40 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 shadow-sm transition-all duration-200 hover:border-zinc-500/50 hover:bg-zinc-800/70 focus-visible:border-violet-400/50 focus-visible:bg-zinc-800/80 focus-visible:ring-2 focus-visible:ring-white/50"
const agentCardStyle =
  "flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-800/30 p-5 pb-7 shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-zinc-800/50 hover:shadow-[0_12px_35px_rgba(139,92,246,0.12)]"
const deleteButtonStyle =
  "flex items-center gap-2 rounded-xl px-3 py-2 text-zinc-500 transition-all duration-200 hover:bg-red-500/10 hover:text-red-400"

const agentIconStyle =
  "grid size-11 place-items-center rounded-xl border bg-white/30 text-white"

const useAgentButtonStyle =
  "h-10 w-full rounded-xl bg-white text-sm font-semibold text-zinc-900 hover:bg-zinc-200 transition-colors"

const emptyStateStyle =
  "mx-auto mt-10 flex max-w-md flex-col items-center justify-center rounded-2xl border border-white/10 bg-zinc-800/20 px-6 py-14 text-center shadow-[0_8px_30px_rgba(0,0,0,0.25)]"


function Agents() {
  const [agents, setAgents] = useState([]);
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)

  const fetchAgents = async () => {
    setLoading(true)
    try {
      const data = await getAllAgents();

      setAgents(data.data)
      setLoading(false)

      console.log(data)

    } catch (error) {

      setLoading(false)
      console.log(error)
    }
  }

  const filteredAgents = agents.filter((agent) => {
    const query = search.toLowerCase().trim()

    return (
      agent?.name.toLowerCase().includes(query) || agent?.instructions.toLowerCase().includes(query) || agent?.knowledgeBase.toLowerCase().includes(query)
    )
  })

  const handleDelete = async (id)=> {
    try {
      await deleteAgentById(id);
      setAgents((prev)=>{
        return (
          prev.filter((a)=>a?._id !== id)
        )
      })
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchAgents()
  }, []);

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-radial-[at_50%_20%] from-zinc-800 via-slate-950 to-black text-white">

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
      <main className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">


            <div>
              <div className="mb-2 flex items-center gap-1.5 text-sm font-medium tracking-wide text-violet-400/70">
                <Bot size={16} className="text-violet-400/70" />
                Agent Workspace
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                My Agents
              </h1>

              <p className="mt-2 text-sm text-zinc-400/70 sm:text-base">
                Manage your agents or choose one to get stared
              </p>

              <p className="mt-2 text-sm text-zinc-400/70 sm:text-base"> total agents : {agents.length}</p>
            </div>


            <Button asChild className={whiteButtonStyle}>
              <Link to="/agents/new" className="inline-flex items-center gap-2">
                <Plus size={18} />
                <span className=''>Create Agent</span>
              </Link>
            </Button>

          </div>

          <div>
            <div className="relative w-full py-3">

              <Search
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 transition-colors duration-200"
              />

              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search agents..."
                className={searchBoxStyle}
              />

            </div>
          </div>

        </div>

        {loading ? (
          <div>
            <RefreshCcw />
            <p>Loading your agents..</p>
          </div>
        ) : (filteredAgents.length > 0) ? (
          <div className="mx-auto mt-6 grid w-full max-w-5xl grid-cols-1 gap-5 px-4 pb-24 sm:px-6 md:grid-cols-2">

            {filteredAgents.map((agent) => {

              const agentId = agent._id;

              return (
                <div
                  key={agentId}
                  className={agentCardStyle}
                >


                  <div>

                    <div className="mb-5 flex items-center justify-between">

                      <div className={agentIconStyle}>
                        <Bot size={22} />
                      </div>

                      <Button
                        variant="ghost"
                        className={deleteButtonStyle}
                        onClick={() => handleDelete(agent?._id)}
                      >
                        <Trash size={16} />
                        Delete
                      </Button>

                    </div>

                    {/* Agent Details */}
                    <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
                      {agent.name}
                    </h2>

                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-400/80">
                      {agent.instructions}
                    </p>

                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 border-t border-white/5 pt-4">

                    <Button
                      asChild
                      className={useAgentButtonStyle}
                    >
                      <Link to="/">
                        Use Agent
                      </Link>
                    </Button>

                  </div>

                </div>
              )
            })
            }

          </div>
        ) :
          (
            <div className={emptyStateStyle}>

              <div className={agentIconStyle}>
                <Bot size={30} />
              </div>

              <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
                {search ? "No Agent Found" : "No agents yet"}
              </h2>

              <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-400/70">
                {search
                  ? "Try searching with another name."
                  : "Create your first AI agent and start automating your tasks."}
              </p>

            </div>
          )}
      </main>
    </div>
  )
}

export default Agents