"use client"

import { useEffect, useState } from "react"
import { Shield, Copy, Download, Calendar, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface Project {
  id: string
  name: string
  type: "free-for-all" | "user-management"
  script: string
  rawLink: string
  whitelisted: string[]
  blacklisted: string[]
  executions: number
  createdAt: string
}

export default function RawScriptPage({ params }: { params: { id: string } }) {
  const [project, setProject] = useState<Project | null>(null)
  const [scriptContent, setScriptContent] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notification, setNotification] = useState("")
  const [origin, setOrigin] = useState("")

  useEffect(() => {
    // Set origin on client side
    setOrigin(window.location.origin)
  }, [])

  useEffect(() => {
    const fetchProject = async () => {
      try {
        // Try to fetch project from server storage
        const response = await fetch(`/api/raw/${params.id}`, {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          }
        })

        if (response.ok) {
          const data = await response.json()
          setProject(data.project)
          setScriptContent(data.project.script)
        } else {
          // Fallback to localStorage (for compatibility)
          const projects = JSON.parse(localStorage.getItem("userProjects") || "[]")
          const localProject = projects.find((p: any) => p.id === params.id)
          
          if (localProject) {
            setProject(localProject)
            setScriptContent(localProject.script)
          } else {
            setError("Script not found")
          }
        }
      } catch (err) {
        console.error("Error fetching project:", err)
        setError("Failed to load script")
      } finally {
        setLoading(false)
      }
    }

    fetchProject()
  }, [params.id])

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    setNotification(`${label} copied to clipboard!`)
    setTimeout(() => setNotification(""), 3000)
  }

  const downloadScript = () => {
    if (!project || !scriptContent) return
    
    const blob = new Blob([scriptContent], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${project.name}_script.lua`
    a.click()
    URL.revokeObjectURL(url)
    setNotification("Script downloaded!")
    setTimeout(() => setNotification(""), 3000)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin mx-auto"></div>
          <div className="text-orange-400">Loading script...</div>
        </div>
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-6xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
            404
          </div>
          <div className="text-xl text-orange-300">Script not found</div>
          <div className="text-sm text-orange-500/60">Script ID: {params.id}</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Notification */}
      {notification && (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-right duration-300">
          <Card className="bg-black border-orange-500 p-4">
            <p className="text-orange-400 text-sm">{notification}</p>
          </Card>
        </div>
      )}

      {/* Header */}
      <header className="bg-black border-b border-orange-500/30 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-orange-400" />
            <div>
              <h1 className="text-2xl font-bold text-orange-400">LuaGuard</h1>
              <p className="text-sm text-orange-400/60">Raw Script Viewer</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => copyToClipboard(project.rawLink, "Raw link")}
              variant="outline"
              size="sm"
              className="bg-black border-orange-500 text-orange-400 hover:bg-orange-500/10"
            >
              <Copy className="w-4 h-4 mr-2" />
              Copy Link
            </Button>
            <Button
              onClick={downloadScript}
              variant="outline"
              size="sm"
              className="bg-black border-orange-500 text-orange-400 hover:bg-orange-500/10"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>
        </div>
      </header>

      {/* Script Info */}
      <div className="max-w-6xl mx-auto p-6">
        <Card className="bg-black border-orange-500/30 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-orange-400">{project.name}</h2>
              <div className="flex items-center gap-4 text-sm text-orange-400/60">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Created: {new Date(project.createdAt).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  {project.executions} executions
                </div>
              </div>
            </div>
            <div className="text-right space-y-1">
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                project.type === "free-for-all" 
                  ? "bg-green-500/20 text-green-400 border border-green-500/30" 
                  : "bg-orange-500/20 text-orange-400 border border-orange-500/30"
              }`}>
                {project.type === "free-for-all" ? "Free for All" : "User Management"}
              </div>
              <div className="text-xs text-orange-400/60">
                ID: {project.id}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-orange-400">Script Content</h3>
              <Button
                onClick={() => copyToClipboard(scriptContent, "Script content")}
                variant="outline"
                size="sm"
                className="bg-black border-orange-500 text-orange-400 hover:bg-orange-500/10"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copy Script
              </Button>
            </div>
            
            {/* Script Display */}
            <div className="relative bg-gray-900 border border-orange-500/20 rounded-lg overflow-hidden">
              {/* Header bar */}
              <div className="bg-gray-800 border-b border-orange-500/20 px-4 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="ml-2 text-xs text-orange-400/60 font-mono">{project.name}.lua</span>
                </div>
                <div className="text-xs text-orange-400/60">
                  {scriptContent.split('\n').length} lines
                </div>
              </div>
              
              <div className="flex">
                {/* Line numbers */}
                <div className="bg-gray-800 p-4 text-orange-400/40 font-mono text-sm select-none min-w-[60px] text-right border-r border-orange-500/20">
                  {scriptContent.split('\n').map((_, i) => (
                    <div key={i} className="leading-5 px-2">
                      {i + 1}
                    </div>
                  ))}
                </div>
                
                {/* Code content */}
                <div className="flex-1 overflow-x-auto">
                  <pre className="p-4 font-mono text-sm text-orange-100 whitespace-pre-wrap max-h-96 overflow-y-auto">
                    <code>{scriptContent}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* Loadstring */}
          <div className="space-y-2 pt-4 border-t border-orange-500/20">
            <h3 className="text-lg font-semibold text-orange-400">Loadstring</h3>
            <div className="flex items-center gap-2">
              <code className="flex-1 bg-gray-900 border border-orange-500/20 rounded-lg p-3 font-mono text-sm text-orange-100">
                {origin ? `loadstring(game:HttpGet("${origin}/api/raw/${project.id}"))()` : 'Loading...'}
              </code>
              <Button
                onClick={() => copyToClipboard(`loadstring(game:HttpGet("${origin}/api/raw/${project.id}"))()`, "Loadstring")}
                disabled={!origin}
                variant="outline"
                size="sm"
                className="bg-black border-orange-500 text-orange-400 hover:bg-orange-500/10"
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
