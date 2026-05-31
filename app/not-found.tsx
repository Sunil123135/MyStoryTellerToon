import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="aurora flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,5rem)] leading-none">
        This scene was left
        <br />
        on the cutting-room floor.
      </h1>
      <p className="mt-5 max-w-md text-muted">
        The page you're looking for doesn't exist. Let's get you back to the
        story.
      </p>
      <Button href="/" className="mt-8">
        Back to home
      </Button>
    </main>
  );
}
