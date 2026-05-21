import { notFound } from "next/navigation";
import { allRecipeSlugs, findRecipeBySlug } from "@/app/data/recipes";
import { RecipeDetailClient } from "./recipe-detail-client";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allRecipeSlugs().map((slug) => ({ slug }));
}

export default async function RecipeDetailPage({ params }: Props) {
  const { slug } = await params;
  const match = findRecipeBySlug(slug);
  if (!match) notFound();

  return <RecipeDetailClient state={match.state} dish={match.dish} />;
}
