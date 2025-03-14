import { SliceZone } from "@prismicio/react";
import { GetHomepageData } from "./api/services/homepage";
import { components } from "@/slices";

export default async function Home() {
  const homepageData = await GetHomepageData();

  return (
    <main className="bg-primary overflow-hidden">
      <SliceZone slices={homepageData?.slices} components={components} />
    </main>
  );
}
