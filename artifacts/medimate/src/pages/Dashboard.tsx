import { Layout } from "@/components/layout/Layout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAuth } from "@/hooks/use-auth";
import { useGetProfile, useGetReminders } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Activity, Bell, HeartPulse, UserCircle, Droplet, Weight, ArrowRight, ChevronRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <Layout>
        <DashboardContent />
      </Layout>
    </ProtectedRoute>
  );
}

function DashboardContent() {
  const { user } = useAuth();
  const { data: profile } = useGetProfile();
  const { data: reminders } = useGetReminders();

  const activeReminders = reminders?.slice(0, 3) || [];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.name} 👋</h1>
        <p className="text-muted-foreground mt-2">Here is an overview of your health status today.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link href="/symptoms">
              <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 text-white shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-1 cursor-pointer h-full group">
                <HeartPulse className="w-10 h-10 mb-4 bg-white/20 p-2 rounded-xl" />
                <h3 className="text-xl font-bold mb-2">Check Symptoms</h3>
                <p className="text-white/80 text-sm mb-4">Not feeling well? Let our AI analyze your symptoms instantly.</p>
                <div className="flex items-center text-sm font-medium text-white group-hover:gap-2 transition-all">
                  Start analysis <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
            
            <Link href="/reminders">
              <div className="bg-gradient-to-br from-secondary to-indigo-500 rounded-2xl p-6 text-white shadow-xl shadow-secondary/20 hover:shadow-secondary/30 transition-all hover:-translate-y-1 cursor-pointer h-full group">
                <Bell className="w-10 h-10 mb-4 bg-white/20 p-2 rounded-xl" />
                <h3 className="text-xl font-bold mb-2">Medications</h3>
                <p className="text-white/80 text-sm mb-4">Manage your medicine schedule and upcoming doses.</p>
                <div className="flex items-center text-sm font-medium text-white group-hover:gap-2 transition-all">
                  View schedule <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
          </div>

          {/* Reminders List */}
          <Card className="rounded-2xl border-border/50 shadow-lg shadow-black/5 overflow-hidden">
            <CardHeader className="bg-muted/30 border-b border-border/50 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="w-5 h-5 text-primary" />
                    Upcoming Reminders
                  </CardTitle>
                  <CardDescription>Your schedule for today</CardDescription>
                </div>
                <Link href="/reminders">
                  <Button variant="ghost" size="sm" className="hidden sm:flex">View All</Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {activeReminders.length > 0 ? (
                <div className="divide-y border-border/50">
                  {activeReminders.map((reminder, i) => (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      key={reminder.id} 
                      className="p-4 sm:p-6 hover:bg-muted/20 transition-colors flex items-center justify-between"
                    >
                      <div className="flex items-start gap-4">
                        <div className="bg-primary/10 text-primary p-3 rounded-xl hidden sm:block">
                          <Activity className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-base">{reminder.medicineName}</h4>
                          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-sm text-muted-foreground mt-1">
                            <span className="flex items-center gap-1">
                              <Droplet className="w-3.5 h-3.5" /> Dosage: {reminder.dosage}
                            </span>
                            <span className="hidden sm:inline">•</span>
                            <span className="flex items-center gap-1 font-medium text-foreground">
                              <Clock className="w-3.5 h-3.5 text-secondary" /> {reminder.time}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="rounded-full">Mark Taken</Button>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-10 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-muted-foreground/50" />
                  </div>
                  <p className="text-muted-foreground">No upcoming reminders.</p>
                  <Link href="/reminders">
                    <Button variant="link" className="mt-2 text-primary">Add a medicine</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Sidebar Widgets */}
        <div className="space-y-6">
          {/* Profile Summary */}
          <Card className="rounded-2xl border-border/50 shadow-lg shadow-black/5">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <UserCircle className="w-5 h-5 text-primary" />
                Health Profile
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <span className="text-muted-foreground text-sm flex items-center gap-2"><UserCircle className="w-4 h-4"/> Age / Gender</span>
                  <span className="font-medium">{profile?.age || user?.age} / {profile?.gender || user?.gender}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <span className="text-muted-foreground text-sm flex items-center gap-2"><Droplet className="w-4 h-4 text-red-500"/> Blood Group</span>
                  <span className="font-medium">{profile?.bloodGroup || "Not set"}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <span className="text-muted-foreground text-sm flex items-center gap-2"><Weight className="w-4 h-4 text-indigo-500"/> Weight</span>
                  <span className="font-medium">{profile?.weight ? `${profile.weight} kg` : "Not set"}</span>
                </div>
                
                <Link href="/profile" className="block mt-4">
                  <Button variant="outline" className="w-full rounded-xl">Update Profile</Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Health Tip Widget */}
          <Card className="rounded-2xl border-border/50 shadow-lg shadow-black/5 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-blue-100 text-blue-600 p-2 rounded-lg">
                  <Activity className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Tip of the day</span>
              </div>
              <h4 className="font-bold text-blue-950 mb-2">Stay Hydrated</h4>
              <p className="text-blue-800/80 text-sm leading-relaxed mb-4">
                Drinking enough water everyday is crucial for many reasons: to regulate body temperature, keep joints lubricated, prevent infections, and deliver nutrients to cells.
              </p>
              <Link href="/blogs" className="text-blue-600 text-sm font-semibold flex items-center hover:text-blue-800 transition-colors">
                Read more articles <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}

// Just a small clock icon since it wasn't imported from lucide
function Clock(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
}
