import { HeartPulse } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-white border-t border-border/50 py-12 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="bg-primary/10 p-2 rounded-xl text-primary">
                <HeartPulse className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl text-foreground">
                Medimate
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-md">
              Your personal AI health companion. Check symptoms instantly, manage your medical profile, and never miss a medication with our smart reminder system.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-foreground mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/symptoms" className="hover:text-primary transition-colors">AI Symptom Checker</Link></li>
              <li><Link href="/reminders" className="hover:text-primary transition-colors">Medicine Reminders</Link></li>
              <li><Link href="/profile" className="hover:text-primary transition-colors">Patient Profiles</Link></li>
              <li><Link href="/blogs" className="hover:text-primary transition-colors">Health Blog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Terms of Service</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Medical Disclaimer</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border/50 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Medimate. All rights reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-1">
            Made with <HeartPulse className="w-4 h-4 text-red-500" /> for better health.
          </p>
        </div>
      </div>
    </footer>
  );
}
