import { AlertCircle } from "lucide-react";

const ImportantNote = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-secondary/50 border border-border rounded-2xl p-8 shadow-soft">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  Important Note
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  All packages are customizable based on medical evaluation,
                  treatment duration, and individual requirements. Final
                  inclusions and pricing may vary accordingly. Our care
                  coordinators will work with you to create a personalized plan
                  that fits your specific needs and goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImportantNote;
