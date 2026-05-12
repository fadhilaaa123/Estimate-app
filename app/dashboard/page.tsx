'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { BrowserWarning } from '@/components/browser-warning'
import { ProjectCard } from '@/components/project-card'
import { TemplateSelector } from '@/components/template-selector'
import { Input } from '@/components/ui/input'
import { ArrowRight, LogOut, Plus } from 'lucide-react'
import type { TemplateType } from '@/lib/templates'
import { templates } from '@/lib/templates'

interface Project {
  id: string
  name: string
  template_type: TemplateType
  budget: number
  spent: number
  created_at: string
}

export default function DashboardPage() {
  const router = useRouter()
  const supabase = createClient()
  const [user, setUser] = useState<any>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [showNewProject, setShowNewProject] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType | null>(null)
  const [projectName, setProjectName] = useState('')
  const [creatingProject, setCreatingProject] = useState(false)

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/auth/login')
        return
      }

      setUser(user)
      await fetchProjects(user.id)
      setLoading(false)
    }

    getUser()
  }, [router, supabase])

  const fetchProjects = async (userId: string) => {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (!error && data) {
      setProjects(data as Project[])
    }
  }

  const handleCreateProject = async () => {
    if (!selectedTemplate || !projectName.trim() || !user) return

    setCreatingProject(true)
    const templateData = templates[selectedTemplate]

    try {
      const { data, error } = await supabase
        .from('projects')
        .insert([
          {
            user_id: user.id,
            name: projectName,
            template_type: selectedTemplate,
            budget: templateData.budget,
            spent: 0,
          },
        ])
        .select()

      if (error) throw error

      if (data && data[0]) {
        // Create default materials
        const projectId = data[0].id
        const materialsToInsert = templateData.defaultItems.map((item) => ({
          project_id: projectId,
          name: item.name,
          category: item.category,
          quantity: item.quantity,
          unit_price: item.unitPrice,
          is_purchased: false,
        }))

        const { error: materialsError } = await supabase
          .from('project_materials')
          .insert(materialsToInsert)

        if (materialsError) throw materialsError

        // Reset form and refresh
        setProjectName('')
        setSelectedTemplate(null)
        setShowNewProject(false)
        await fetchProjects(user.id)
        router.push(`/dashboard/project/${projectId}`)
      }
    } catch (err) {
      console.error('Error creating project:', err)
    } finally {
      setCreatingProject(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  const handleDeleteProject = async (projectId: string) => {
    try {
      const { error } = await supabase.from('projects').delete().eq('id', projectId)

      if (error) throw error

      await fetchProjects(user.id)
    } catch (err) {
      console.error('Error deleting project:', err)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-blue text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-bold mb-4">EstiMate</p>
          <p className="text-label opacity-70">Memuat data...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-brand-blue text-white">
      <div className="fixed inset-0 grid-pattern pointer-events-none" />
      <BrowserWarning />

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 sticky top-0 bg-brand-blue/95 backdrop-blur">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-display text-4xl md:text-5xl">EstiMate</h1>
              <p className="text-label text-white/60">
                Selamat datang, {user?.user_metadata?.display_name || user?.email?.split('@')[0]}
              </p>
            </div>
            <Button
              onClick={handleLogout}
              className="border-2 border-white text-white hover:bg-white hover:text-brand-blue px-4 py-2"
            >
              <LogOut className="w-4 h-4 mr-2" /> Keluar
            </Button>
          </div>
        </div>
      </header>

      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* New Project Section */}
        {!showNewProject ? (
          <div className="mb-12">
            <Button
              onClick={() => setShowNewProject(true)}
              className="w-full md:w-auto px-8 py-4 bg-white text-brand-blue border-2 border-white font-bold text-lg hover:bg-white/90"
            >
              <Plus className="w-5 h-5 mr-2" /> Proyek Baru
            </Button>
          </div>
        ) : (
          <div className="border-2 border-white/20 bg-brand-blue/50 p-8 mb-12 backdrop-blur">
            <h2 className="text-label font-bold text-white/70 mb-6">Pilih Template Proyek</h2>
            <TemplateSelector selected={selectedTemplate} onSelect={setSelectedTemplate} />

            <div className="mt-8 space-y-4">
              <div>
                <label className="text-label block mb-2">Nama Proyek</label>
                <Input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="Contoh: Maket Gedung Tugas Akhir"
                  className="w-full px-4 py-3 border-2 border-white bg-brand-blue text-white placeholder-white/50"
                />
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handleCreateProject}
                  disabled={!selectedTemplate || !projectName.trim() || creatingProject}
                  className="flex-1 px-6 py-3 bg-white text-brand-blue border-2 border-white font-bold hover:bg-white/90 disabled:opacity-50"
                >
                  {creatingProject ? 'Membuat...' : 'Buat Proyek'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button
                  onClick={() => {
                    setShowNewProject(false)
                    setSelectedTemplate(null)
                    setProjectName('')
                  }}
                  className="px-6 py-3 border-2 border-white text-white hover:bg-white hover:text-brand-blue"
                >
                  Batal
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Projects Grid */}
        <section>
          <div className="mb-8">
            <span className="text-label text-white/60">Proyekmu</span>
            <h2 className="text-3xl font-bold mt-1">
              {projects.length} {projects.length === 1 ? 'Proyek' : 'Proyek'}
            </h2>
          </div>

          {projects.length === 0 ? (
            <div className="border-2 border-dashed border-white/20 p-12 text-center rounded">
              <p className="text-white/60 text-lg">Belum ada proyek. Buat proyek pertamamu sekarang!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  id={project.id}
                  name={project.name}
                  templateType={project.template_type}
                  budget={project.budget}
                  spent={project.spent}
                  onDelete={() => handleDeleteProject(project.id)}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
