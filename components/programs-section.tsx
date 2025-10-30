import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Cpu, Zap, Building, Leaf, Microscope, Calculator } from "lucide-react"

export function ProgramsSection() {
  const programs = [
    {
      icon: Cpu,
      title: "Teknik Informatika",
      description: "Program studi yang fokus pada pengembangan sistem informasi, pemrograman, dan teknologi komputer.",
      faculty: "Fakultas Informatika",
    },
    {
      icon: Zap,
      title: "Teknik Elektro",
      description: "Mempelajari sistem kelistrikan, elektronika, dan teknologi energi terbarukan.",
      faculty: "Fakultas Teknik Elektro",
    },
    {
      icon: Building,
      title: "Teknik Sipil",
      description: "Merancang dan membangun infrastruktur untuk mendukung pembangunan berkelanjutan.",
      faculty: "Fakultas Teknik Sipil dan Perencanaan",
    },
    {
      icon: Leaf,
      title: "Teknik Lingkungan",
      description: "Solusi teknologi untuk pelestarian lingkungan dan pengelolaan sumber daya alam.",
      faculty: "Fakultas Teknik Sipil dan Perencanaan",
    },
    {
      icon: Microscope,
      title: "Sains Atmosfer",
      description: "Studi tentang atmosfer bumi, cuaca, iklim, dan fenomena meteorologi.",
      faculty: "Fakultas Sains",
    },
    {
      icon: Calculator,
      title: "Matematika",
      description: "Pengembangan kemampuan analitis dan pemecahan masalah melalui matematika terapan.",
      faculty: "Fakultas Sains",
    },
  ]

  return (
    <section id="program" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Program Studi Unggulan</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            ITERA menawarkan berbagai program studi berkualitas tinggi yang dirancang untuk mempersiapkan mahasiswa
            menghadapi tantangan masa depan.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => {
            const IconComponent = program.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{program.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">{program.faculty}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{program.description}</p>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Pelajari Lebih Lanjut
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
