import { HeroSection } from "@/components/organisms/HeroSection";
import { Button } from "@/components/atoms/Button";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <HeroSection
      title="Page Not Found"
      subtitle="The page you're looking for doesn't exist or has been moved."
      compact
    >
      <Button href="/" icon={<ArrowRight size={16} />}>
        Back to Home
      </Button>
    </HeroSection>
  );
}
