import { Instagram, Youtube, Twitter, Send } from "lucide-react";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");

  return (
    <footer className="py-16 px-4 bg-gradient-section border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold font-display text-gradient-primary mb-3">DRIPVERSE</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              India's Gen Z fashion destination. Curating the dopest fits from top Indian brands. Drip different, shop Indian. 🇮🇳
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#products" className="hover:text-primary transition-colors">The Drop</a></li>
              <li><a href="#runway" className="hover:text-primary transition-colors">Virtual Runway</a></li>
              <li><span className="cursor-default">About Us</span></li>
              <li><span className="cursor-default">Contact</span></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Stay in the Loop 💌</h4>
            <p className="text-sm text-muted-foreground mb-3">Get notified about new drops & exclusive deals.</p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 px-4 py-2.5 rounded-full bg-muted neon-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center glow-purple hover:scale-110 transition-transform">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-border gap-4">
          <p className="text-sm text-muted-foreground">
            Made with 💜 in India • © 2026 DripVerse
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-9 h-9 rounded-full neon-border flex items-center justify-center text-muted-foreground hover:text-neon-pink hover:border-neon-pink transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full neon-border flex items-center justify-center text-muted-foreground hover:text-neon-blue hover:border-neon-blue transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full neon-border flex items-center justify-center text-muted-foreground hover:text-neon-purple hover:border-neon-purple transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
