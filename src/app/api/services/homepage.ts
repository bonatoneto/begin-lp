import { createClient } from "@/prismicio";

export async function GetHomepageData() {
  const prismic = createClient()
  const home = await prismic.getByUID('homepage', 'home')

  return home.data
}