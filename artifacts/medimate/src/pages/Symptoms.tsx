import { Layout } from "@/components/layout/Layout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useCheckSymptoms } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Brain, HeartPulse, AlertTriangle, Loader2, Info, Stethoscope } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";

const symptomsSchema = z.object({
  symptoms: z.string().min(10, "Please describe your symptoms in more detail (at least 10 characters)."),
});

type SymptomsForm = z.infer<typeof symptomsSchema>;

export default function Symptoms() {
  return (
    <ProtectedRoute>
      <Layout>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-4xl">
          <div className="mb-10 text-center">
            <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-4">
              <Brain className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">AI Symptom Checker</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Describe how you're feeling in detail. Our AI will analyze your symptoms to suggest potential causes and next steps for care.
            </p>
          </div>

          <SymptomsCheckerContent />
        </div>
      </Layout>
    </ProtectedRoute>
  );
}

function SymptomsCheckerContent() {
  const { mutate: checkSymptoms, isPending, data: result, error } = useCheckSymptoms();
  
  const { register, handleSubmit, formState: { errors } } = useForm<SymptomsForm>({
    resolver: zodResolver(symptomsSchema),
  });

  const onSubmit = (data: SymptomsForm) => {
    checkSymptoms({ data });
  };

  return (
    <div className="space-y-8">
      <Card className="rounded-3xl border-border/50 shadow-xl shadow-black/5 overflow-hidden relative">
        <div className="absolute top-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-primary"></div>
        <CardContent className="p-6 sm:p-8 pt-10">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-3">
              <label htmlFor="symptoms" className="text-sm font-semibold text-foreground flex items-center gap-2">
                <HeartPulse className="w-4 h-4 text-primary" />
                What are your symptoms?
              </label>
              <Textarea 
                id="symptoms"
                placeholder="E.g., I've had a severe headache and slight fever for the past 2 days. My throat also hurts a bit when swallowing..."
                className={`min-h-[150px] resize-y rounded-2xl bg-background text-base p-4 ${errors.symptoms ? 'border-destructive focus-visible:ring-destructive' : 'border-border'}`}
                {...register("symptoms")}
              />
              {errors.symptoms && <p className="text-sm text-destructive">{errors.symptoms.message}</p>}
            </div>

            <Button 
              type="submit" 
              className="w-full sm:w-auto px-8 h-12 rounded-xl text-base font-semibold shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all"
              disabled={isPending}
            >
              {isPending ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Analyzing Symptoms...
                </>
              ) : (
                <>
                  <Stethoscope className="w-5 h-5 mr-2" />
                  Analyze Symptoms
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {error && (
        <Alert variant="destructive" className="rounded-2xl border-red-200 bg-red-50 text-red-800">
          <AlertTriangle className="h-5 w-5" />
          <AlertTitle>Analysis Failed</AlertTitle>
          <AlertDescription>{(error as any)?.error || "Failed to analyze symptoms. Please try again."}</AlertDescription>
        </Alert>
      )}

      <AnimatePresence>
        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Emergency Alert */}
            {result.emergency && (
              <Alert className="rounded-2xl border-red-500 bg-red-50 text-red-900 shadow-lg shadow-red-500/10">
                <AlertTriangle className="h-6 w-6 text-red-600" />
                <AlertTitle className="text-lg font-bold text-red-700 ml-2">Seek Immediate Medical Attention</AlertTitle>
                <AlertDescription className="ml-2 text-base mt-2">
                  Your symptoms suggest a potentially severe medical emergency. Please contact your local emergency services or go to the nearest emergency room immediately.
                </AlertDescription>
              </Alert>
            )}

            <Card className={`rounded-3xl border-border/50 shadow-lg overflow-hidden ${result.emergency ? 'border-red-200' : ''}`}>
              <CardContent className="p-0">
                <div className="bg-muted/30 p-6 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Brain className="w-5 h-5 text-primary" />
                    Analysis Results
                  </h3>
                  <div className={`px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider border
                    ${result.severity === 'mild' ? 'bg-green-100 text-green-700 border-green-200' : 
                      result.severity === 'moderate' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' : 
                      'bg-red-100 text-red-700 border-red-200'}`}
                  >
                    {result.severity} Severity
                  </div>
                </div>
                
                <div className="p-6 sm:p-8 space-y-8">
                  <div>
                    <h4 className="text-sm uppercase tracking-wider font-semibold text-muted-foreground mb-3">Possible Condition</h4>
                    <p className="text-2xl font-bold text-foreground">{result.possibleIllness}</p>
                  </div>
                  
                  <div className="h-px w-full bg-border/50"></div>
                  
                  <div>
                    <h4 className="text-sm uppercase tracking-wider font-semibold text-muted-foreground mb-3">Suggested Care Steps</h4>
                    <div className="prose prose-sm max-w-none text-foreground/80">
                      {result.suggestedCare.split('\n').map((paragraph, idx) => (
                        <p key={idx} className="mb-2 leading-relaxed">{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-50/50 border-t border-blue-100 p-6 flex items-start gap-4">
                  <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-800/80 italic leading-relaxed">
                    <strong>Medical Disclaimer:</strong> {result.disclaimer}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
