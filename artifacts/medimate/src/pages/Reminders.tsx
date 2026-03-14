import { Layout } from "@/components/layout/Layout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useGetReminders, useCreateReminder, useDeleteReminder } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Bell, Plus, Clock, Pill, Trash2, CalendarDays, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

const reminderSchema = z.object({
  medicineName: z.string().min(1, "Medicine name is required"),
  dosage: z.string().min(1, "Dosage is required (e.g., 1 tablet, 500mg)"),
  time: z.string().min(1, "Time is required"),
  notes: z.string().optional(),
});

type ReminderForm = z.infer<typeof reminderSchema>;

export default function Reminders() {
  return (
    <ProtectedRoute>
      <Layout>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-5xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
            <div>
              <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                <Bell className="w-8 h-8 text-primary" />
                Medicine Reminders
              </h1>
              <p className="text-muted-foreground mt-2">Manage your medication schedule.</p>
            </div>
            <CreateReminderDialog />
          </div>

          <RemindersList />
        </div>
      </Layout>
    </ProtectedRoute>
  );
}

function CreateReminderDialog() {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const { mutate: createReminder, isPending } = useCreateReminder({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["/api/reminders"] });
        setOpen(false);
        reset();
      }
    }
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ReminderForm>({
    resolver: zodResolver(reminderSchema),
  });

  const onSubmit = (data: ReminderForm) => {
    createReminder({ data });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="rounded-xl shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all">
          <Plus className="w-5 h-5 mr-2" /> Add Reminder
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] rounded-3xl p-6 border-border/50">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-2xl">New Medicine</DialogTitle>
          <DialogDescription>
            Add a new medication to your daily schedule.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="medicineName">Medicine Name</Label>
            <div className="relative">
              <Pill className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input 
                id="medicineName" 
                placeholder="e.g. Amoxicillin" 
                className={`pl-9 rounded-xl ${errors.medicineName ? 'border-destructive' : ''}`}
                {...register("medicineName")}
              />
            </div>
            {errors.medicineName && <p className="text-xs text-destructive">{errors.medicineName.message}</p>}
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dosage">Dosage</Label>
              <Input 
                id="dosage" 
                placeholder="1 tablet" 
                className={`rounded-xl ${errors.dosage ? 'border-destructive' : ''}`}
                {...register("dosage")}
              />
              {errors.dosage && <p className="text-xs text-destructive">{errors.dosage.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Time</Label>
              <div className="relative">
                <Clock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input 
                  id="time" 
                  type="time" 
                  className={`pl-9 rounded-xl ${errors.time ? 'border-destructive' : ''}`}
                  {...register("time")}
                />
              </div>
              {errors.time && <p className="text-xs text-destructive">{errors.time.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes (Optional)</Label>
            <Textarea 
              id="notes" 
              placeholder="Take after meals..." 
              className="rounded-xl resize-none h-20"
              {...register("notes")}
            />
          </div>

          <Button type="submit" className="w-full rounded-xl mt-6 h-12" disabled={isPending}>
            {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
            Save Reminder
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function RemindersList() {
  const { data: reminders, isLoading } = useGetReminders();
  const queryClient = useQueryClient();
  const { mutate: deleteReminder, isPending: isDeleting } = useDeleteReminder({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["/api/reminders"] });
      }
    }
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!reminders || reminders.length === 0) {
    return (
      <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-border/60">
        <div className="bg-primary/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CalendarDays className="w-10 h-10 text-primary/50" />
        </div>
        <h3 className="text-xl font-bold text-foreground mb-2">No reminders yet</h3>
        <p className="text-muted-foreground mb-6">You haven't set up any medication reminders.</p>
        <CreateReminderDialog />
      </div>
    );
  }

  // Sort by time
  const sortedReminders = [...reminders].sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence>
        {sortedReminders.map((reminder, i) => (
          <motion.div
            key={reminder.id}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <Card className="rounded-2xl border-border/50 shadow-md hover:shadow-lg transition-all h-full flex flex-col overflow-hidden group">
              <div className="h-2 w-full bg-gradient-to-r from-secondary to-primary"></div>
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <Pill className="w-6 h-6 text-primary" />
                  </div>
                  <div className="bg-muted px-3 py-1 rounded-full flex items-center text-sm font-bold">
                    <Clock className="w-4 h-4 mr-1.5 text-secondary" />
                    {reminder.time}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-1">{reminder.medicineName}</h3>
                <p className="text-muted-foreground font-medium mb-4">{reminder.dosage}</p>
                
                {reminder.notes && (
                  <div className="bg-muted/30 p-3 rounded-lg text-sm text-foreground/80 mb-4 flex-1">
                    {reminder.notes}
                  </div>
                )}
                
                <div className="mt-auto pt-4 flex justify-between items-center border-t border-border/50">
                  <span className="text-xs text-muted-foreground">
                    Added {format(new Date(reminder.createdAt), 'MMM d, yyyy')}
                  </span>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => deleteReminder({ id: reminder.id })}
                    disabled={isDeleting}
                    title="Delete reminder"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
