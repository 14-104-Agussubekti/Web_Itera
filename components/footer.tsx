import Link from "next/link"
import { GraduationCap, MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from "lucide-react"

export function Footer() {
  const quickLinks = [
    { name: "Tentang ITERA", href: "#tentang" },
    { name: "Program Studi", href: "#program" },
    { name: "Penelitian", href: "#penelitian" },
    { name: "Pengabdian Masyarakat", href: "#pengabdian" },
    { name: "Kerjasama", href: "#kerjasama" },
  ]

  const academicLinks = [
    { name: "Penerimaan Mahasiswa Baru", href: "#pmb" },
    { name: "Sistem Informasi Akademik", href: "#sia" },
    { name: "E-Learning", href: "#elearning" },
    { name: "Perpustakaan Digital", href: "#perpustakaan" },
    { name: "Jurnal Ilmiah", href: "#jurnal" },
  ]

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "YouTube", icon: Youtube, href: "#" },
  ]

  return (
    <footer id="kontak" className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <GraduationCap className="h-8 w-8" />
              <div className="flex flex-col">
                <span className="text-xl font-bold">ITERA</span>
                <span className="text-xs opacity-80">Institut Teknologi Sumatera</span>
              </div>
            </Link>
            <p className="text-sm opacity-80 mb-6 text-pretty">
              Perguruan tinggi negeri yang berkomitmen menghasilkan lulusan berkualitas tinggi dalam bidang sains,
              teknologi, dan rekayasa untuk memajukan Indonesia.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <div className="text-sm">
                  <p>Jalan Terusan Ryacudu</p>
                  <p>Way Hui, Jati Agung</p>
                  <p>Lampung Selatan 35365</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">(0721) 8030188</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">info@itera.ac.id</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Tautan Cepat</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Akademik</h3>
            <ul className="space-y-2">
              {academicLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Ikuti Kami</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
                    aria-label={social.name}
                  >
                    <IconComponent className="h-5 w-5" />
                  </Link>
                )
              })}
            </div>

            <div className="mt-6">
              <h4 className="font-medium mb-2">Newsletter</h4>
              <p className="text-sm opacity-80 mb-3">Dapatkan informasi terbaru dari ITERA</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Email Anda"
                  className="flex-1 px-3 py-2 text-sm bg-primary-foreground/10 border border-primary-foreground/20 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary-foreground/50"
                />
                <button className="px-4 py-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-r-lg transition-colors">
                  <Mail className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm opacity-80">© 2024 Institut Teknologi Sumatera. Seluruh hak cipta dilindungi.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="#" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                Kebijakan Privasi
              </Link>
              <Link href="#" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                Syarat & Ketentuan
              </Link>
              <Link href="#" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
