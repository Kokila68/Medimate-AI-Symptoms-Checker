import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Activity, ShieldCheck, Clock, Brain } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

const features = [
  {
    icon: <Brain className="w-8 h-8 text-primary" />,
    title: "AI Symptom Analysis",
    description: "Describe how you feel, and our AI will provide potential conditions and suggest care steps instantly."
  },
  {
    icon: <Clock className="w-8 h-8 text-secondary" />,
    title: "Smart Reminders",
    description: "Never miss a dose. Set up comprehensive medicine schedules and get notified at the right time."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-emerald-500" />,
    title: "Secure Health Profile",
    description: "Keep your medical history, allergies, and vitals securely stored in one easily accessible place."
  },
  {
    icon: <Activity className="w-8 h-8 text-indigo-500" />,
    title: "Expert Health Blog",
    description: "Stay informed with our curated library of health tips, medical news, and wellness articles."
  }
];

export default function Home() {
  const { isAuthenticated } = useAuth();
  
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Your Intelligent Health Companion
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Understand your symptoms, <span className="text-gradient">faster than ever.</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Medimate uses advanced AI to evaluate your symptoms, remind you of your medications, and keep your health profile organized—all in one secure platform.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href={isAuthenticated ? "/dashboard" : "/register"}>
                  <Button size="lg" className="rounded-full h-14 px-8 text-base shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1 transition-all">
                    {isAuthenticated ? "Go to Dashboard" : "Get Started Free"}
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/blogs">
                  <Button variant="outline" size="lg" className="rounded-full h-14 px-8 text-base bg-white/50 backdrop-blur border-border hover:bg-white transition-all">
                    Read Health Tips
                  </Button>
                </Link>
              </div>
              
              <div className="mt-12 flex items-center gap-6 text-sm font-medium text-muted-foreground">
                <div className="flex -space-x-3">
                  {/* landing page trusted users avatars */}
                  <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" alt="User" />
                  <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop" alt="User" />
                  <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop" alt="User" />
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-secondary flex items-center justify-center text-white text-xs">+2k</div>
                </div>
                <p>Trusted by thousands of users worldwide.</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-[3rem] transform rotate-3 scale-105 -z-10 blur-2xl"></div>
              <img 
                src={`${import.meta.env.BASE_URL}images/hero-doctor.png`} 
                alt="AI Health Assistant" 
                className="w-full h-auto rounded-[2rem] shadow-2xl object-cover border border-white/50 bg-white"
              />
              
              {/* Floating feature card */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-10 glass-panel p-4 rounded-2xl flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold">Analysis Complete</p>
                  <p className="text-xs text-muted-foreground">Mild symptoms detected</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to manage your health</h2>
            <p className="text-lg text-muted-foreground">Powerful tools designed to give you peace of mind and clarity when you aren't feeling your best.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-3xl bg-background border border-border/50 hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
              >
                <div className="mb-6 p-4 bg-white rounded-2xl inline-block shadow-sm group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/abstract-health.png`} 
            alt="Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-primary/95 backdrop-blur-sm"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to take control of your health?</h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Join Medimate today and get instant AI symptom analysis and smart medicine tracking for free.
          </p>
          <Link href={isAuthenticated ? "/dashboard" : "/register"}>
            <Button size="lg" variant="secondary" className="rounded-full h-14 px-10 text-lg text-primary font-bold shadow-2xl hover:scale-105 transition-transform">
              Create Your Free Profile
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
