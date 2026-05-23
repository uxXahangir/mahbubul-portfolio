import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  return (
    <Card className="max-w-xl border-white/10 bg-white/5 py-0">
      <CardHeader className="pb-0">
        <CardTitle className="text-2xl font-semibold">Contact</CardTitle>
      </CardHeader>
      <CardContent className="py-4">
        <form className="space-y-4">
          <Input
            className="border-white/10 bg-black/30 placeholder:text-muted-foreground"
            placeholder="Your name"
          />
          <Input
            type="email"
            className="border-white/10 bg-black/30 placeholder:text-muted-foreground"
            placeholder="Your email"
          />
          <Textarea
            rows={4}
            className="border-white/10 bg-black/30 text-white placeholder:text-muted-foreground"
            placeholder="Tell me about your project"
          />
          <Button type="button" className="bg-white text-black hover:bg-white/90">
            Send Message
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
