export default function Footer() {
  const socialLinks = [
    { icon: "🔗", label: "LinkedIn", href: "#" },
    { icon: "f", label: "Facebook", href: "#" },
    { icon: "📷", label: "Instagram", href: "#" },
    { icon: "▶️", label: "YouTube", href: "#" },
  ]

  return (
    <footer className="bg-primary border-t border-border py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Left Section */}
          <div className="text-sm text-muted-foreground">
            <p>For more designs and tutorials, please</p>
            <p>click on Subscribe to visit my channel.</p>
          </div>

          {/* Right Section */}
          <div className="flex flex-col md:flex-row md:justify-end md:items-center gap-4 md:gap-8">
            <div className="flex items-center gap-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:text-accent hover:border-accent transition-colors"
                  title={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              © 2025 All rights reserved by Omar ALAOUI DAHBI & NEXT DESIGN
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
