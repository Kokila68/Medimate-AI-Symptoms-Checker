import { Layout } from "@/components/layout/Layout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useGetProfile, useUpdateProfile } from "@workspace/api-client-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserCircle, Pencil, Save, X, Activity, Droplet, Weight, Ruler } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQueryClient } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const profileSchema = z.object({
  bloodGroup: z.string().optional().nullable(),
  height: z.coerce.number().optional().nullable(),
  weight: z.coerce.number().optional().nullable(),
  allergies: z.string().optional().nullable(),
  medicalConditions: z.string().optional().nullable(),
});

type ProfileForm = z.infer<typeof profileSchema>;

export default function Profile() {
  return (
    <ProtectedRoute>
      <Layout>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-4xl">
          <ProfileContent />
        </div>
      </Layout>
    </ProtectedRoute>
  );
}

function ProfileContent() {
  const { user } = useAuth();
  const { data: profile, isLoading } = useGetProfile();
  const [isEditing, setIsEditing] = useState(false);
  const queryClient = useQueryClient();
  
  const { mutate: updateProfile, isPending } = useUpdateProfile({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["/api/profile"] });
        setIsEditing(false);
      }
    }
  });

  const { register, handleSubmit, reset } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
  });

  // Update form defaults when profile data loads
  useEffect(() => {
    if (profile) {
      reset({
        bloodGroup: profile.bloodGroup || "",
        height: profile.height || undefined,
        weight: profile.weight || undefined,
        allergies: profile.allergies || "",
        medicalConditions: profile.medicalConditions || "",
      });
    }
  }, [profile, reset]);

  const onSubmit = (data: ProfileForm) => {
    updateProfile({ data });
  };

  if (isLoading || !profile) {
    return <div className="animate-pulse h-96 bg-muted rounded-3xl"></div>;
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      {/* Header Card */}
      <Card className="rounded-3xl border-border/50 shadow-lg mb-8 overflow-hidden relative">
        <div className="h-32 bg-gradient-to-r from-primary to-secondary w-full absolute top-0 left-0"></div>
        <CardContent className="pt-16 pb-8 px-8 relative z-10 flex flex-col sm:flex-row items-center sm:items-end gap-6 text-center sm:text-left">
          <div className="w-32 h-32 rounded-full border-4 border-white bg-white shadow-xl flex items-center justify-center overflow-hidden shrink-0">
            <div className="w-full h-full bg-primary/10 flex items-center justify-center text-primary">
              <UserCircle className="w-16 h-16" />
            </div>
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-foreground mb-1">{profile.name}</h1>
            <p className="text-muted-foreground font-medium">{user?.email}</p>
          </div>
          <div className="flex gap-2">
            {!isEditing ? (
              <Button onClick={() => setIsEditing(true)} className="rounded-full shadow-lg">
                <Pencil className="w-4 h-4 mr-2" /> Edit Profile
              </Button>
            ) : (
              <>
                <Button variant="outline" onClick={() => { setIsEditing(false); reset(); }} className="rounded-full">
                  <X className="w-4 h-4 mr-2" /> Cancel
                </Button>
                <Button onClick={handleSubmit(onSubmit)} className="rounded-full shadow-lg" disabled={isPending}>
                  <Save className="w-4 h-4 mr-2" /> Save
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Basic Info */}
        <Card className="rounded-2xl border-border/50 shadow-md md:col-span-1 h-fit">
          <CardHeader className="pb-4 border-b border-border/50">
            <CardTitle className="text-lg">Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Age</p>
              <p className="font-semibold">{profile.age} years</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Gender</p>
              <p className="font-semibold capitalize">{profile.gender}</p>
            </div>
            
            <div className="pt-4 mt-4 border-t border-border/50 space-y-4">
              {isEditing ? (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="bloodGroup" className="flex items-center gap-2"><Droplet className="w-4 h-4 text-red-500"/> Blood Group</Label>
                    <Input id="bloodGroup" placeholder="e.g. O+" {...register("bloodGroup")} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="height" className="flex items-center gap-2"><Ruler className="w-4 h-4 text-primary"/> Height (cm)</Label>
                    <Input id="height" type="number" {...register("height")} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weight" className="flex items-center gap-2"><Weight className="w-4 h-4 text-indigo-500"/> Weight (kg)</Label>
                    <Input id="weight" type="number" {...register("weight")} />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1 flex items-center gap-2"><Droplet className="w-4 h-4 text-red-500"/> Blood Group</p>
                    <p className="font-semibold">{profile.bloodGroup || "Not specified"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1 flex items-center gap-2"><Ruler className="w-4 h-4 text-primary"/> Height</p>
                    <p className="font-semibold">{profile.height ? `${profile.height} cm` : "Not specified"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1 flex items-center gap-2"><Weight className="w-4 h-4 text-indigo-500"/> Weight</p>
                    <p className="font-semibold">{profile.weight ? `${profile.weight} kg` : "Not specified"}</p>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Medical Info */}
        <Card className="rounded-2xl border-border/50 shadow-md md:col-span-2">
          <CardHeader className="pb-4 border-b border-border/50">
            <CardTitle className="text-lg flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Medical History
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="space-y-2">
              <Label className="text-base">Allergies</Label>
              {isEditing ? (
                <Textarea 
                  placeholder="List any known allergies (medications, food, environmental)..." 
                  className="min-h-[100px] resize-y rounded-xl"
                  {...register("allergies")}
                />
              ) : (
                <div className="bg-muted/30 p-4 rounded-xl min-h-[100px]">
                  {profile.allergies ? (
                    <p className="whitespace-pre-wrap">{profile.allergies}</p>
                  ) : (
                    <p className="text-muted-foreground italic">No allergies recorded.</p>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-base">Medical Conditions</Label>
              {isEditing ? (
                <Textarea 
                  placeholder="List any chronic or past medical conditions..." 
                  className="min-h-[100px] resize-y rounded-xl"
                  {...register("medicalConditions")}
                />
              ) : (
                <div className="bg-muted/30 p-4 rounded-xl min-h-[100px]">
                  {profile.medicalConditions ? (
                    <p className="whitespace-pre-wrap">{profile.medicalConditions}</p>
                  ) : (
                    <p className="text-muted-foreground italic">No medical conditions recorded.</p>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
