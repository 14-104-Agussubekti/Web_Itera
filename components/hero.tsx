import { Button } from "@/components/ui/button"
import { ArrowRight, Users, Award } from "lucide-react"

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 to-secondary/5 py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              Membangun Masa Depan Melalui <span className="text-primary">Teknologi</span> dan{" "}
              <span className="text-secondary">Inovasi</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              Institut Teknologi Sumatera (ITERA) adalah perguruan tinggi negeri yang berkomitmen menghasilkan lulusan
              berkualitas tinggi dalam bidang sains, teknologi, dan rekayasa untuk memajukan Indonesia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Jelajahi Program Studi
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline">
                Pelajari Lebih Lanjut
              </Button>
            </div>
          </div>

          <div className="relative">
            <img
              src="/placeholder-w4vbz.png"
              alt="Kampus ITERA dengan mahasiswa"
              className="rounded-lg shadow-2xl"
            />

            {/* Stats Cards */}
            <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-lg shadow-lg border">
              <div className="flex items-center space-x-3">
                <Users className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-2xl font-bold text-card-foreground">15,000+</p>
                  <p className="text-sm text-muted-foreground">Mahasiswa Aktif</p>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-card p-4 rounded-lg shadow-lg border">
              <div className="flex items-center space-x-3">
                <Award className="h-8 w-8 text-secondary" />
                <div>
                  <p className="text-2xl font-bold text-card-foreground">A</p>
                  <p className="text-sm text-muted-foreground">Akreditasi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
