import { createClient } from "@/prismicio";

export async function GetHomepageData() {
  const prismic = createClient()
  const response = await prismic.getSingle('homepage').catch(() => null)

  return response?.data
}