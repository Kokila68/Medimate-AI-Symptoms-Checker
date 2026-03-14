import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useAuth } from "@/hooks/use-auth";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, Redirect } from "wouter";
import { HeartPulse, Loader2, Mail, Lock, User, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { RegisterRequestGender } from "@workspace/api-client-react";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  age: z.coerce.number().min(1, "Age is required").max(120, "Please enter a valid age"),
  gender: z.nativeEnum(RegisterRequestGender, { required_error: "Please select a gender" }),
});

type RegisterForm = z.infer<typeof registerSchema>;

export default function Register() {
  const { register: registerUser, isRegistering, isAuthenticated } = useAuth();
  
  const { register: formRegister, handleSubmit, control, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      gender: "male"
    }
  });

  if (isAuthenticated) {
    return <Redirect to="/dashboard" />;
  }

  const onSubmit = (data: RegisterForm) => {
    registerUser({ data });
  };

  return (
    <Layout>
      <div className="flex-1 flex items-center justify-center p-4 py-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-xl"
        >
          <div className="bg-white rounded-3xl shadow-xl shadow-primary/5 border border-border/50 p-8 sm:p-10">
            <div className="flex flex-col items-center mb-8 text-center">
              <div className="bg-primary/10 p-3 rounded-2xl text-primary mb-4">
                <HeartPulse className="w-8 h-8" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">Create your account</h1>
              <p className="text-muted-foreground mt-2">Join Medimate to get personalized health insights</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <Input 
                    id="name" 
                    placeholder="John Doe" 
                    className={`pl-10 h-12 rounded-xl bg-background ${errors.name ? 'border-destructive focus-visible:ring-destructive' : ''}`}
                    {...formRegister("name")}
                  />
                </div>
                {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="you@example.com" 
                    className={`pl-10 h-12 rounded-xl bg-background ${errors.email ? 'border-destructive focus-visible:ring-destructive' : ''}`}
                    {...formRegister("email")}
                  />
                </div>
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    className={`pl-10 h-12 rounded-xl bg-background ${errors.password ? 'border-destructive focus-visible:ring-destructive' : ''}`}
                    {...formRegister("password")}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">Must be at least 6 characters long.</p>
                {errors.password && <p className="text-xs text-destructive mt-1">{errors.password.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <Input 
                      id="age" 
                      type="number" 
                      placeholder="25" 
                      className={`pl-10 h-12 rounded-xl bg-background ${errors.age ? 'border-destructive focus-visible:ring-destructive' : ''}`}
                      {...formRegister("age")}
                    />
                  </div>
                  {errors.age && <p className="text-xs text-destructive mt-1">{errors.age.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label>Gender</Label>
                  <Controller
                    control={control}
                    name="gender"
                    render={({ field }) => (
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex gap-4 pt-2"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="male" id="male" />
                          <Label htmlFor="male" className="font-normal cursor-pointer">Male</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="female" id="female" />
                          <Label htmlFor="female" className="font-normal cursor-pointer">Female</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="other" id="other" />
                          <Label htmlFor="other" className="font-normal cursor-pointer">Other</Label>
                        </div>
                      </RadioGroup>
                    )}
                  />
                  {errors.gender && <p className="text-xs text-destructive mt-1">{errors.gender.message}</p>}
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 rounded-xl text-base font-semibold shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all mt-4"
                disabled={isRegistering}
              >
                {isRegistering ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Creating account...
                  </>
                ) : "Create Account"}
              </Button>
            </form>

            <div className="mt-8 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-primary hover:underline">
                Sign in here
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
