import NewYearGreetingCard from "@/components/ui/NewYearGretingCard";
import { Suspense } from "react";

export default function Home() {
  return (
      <Suspense fallback={null}>
      <NewYearGreetingCard />
    </Suspense>
  )
}
