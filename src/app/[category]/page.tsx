"use client";

import { use } from "react";
import { CategoryPage } from "@/components/dealhub/pages/CategoryPage";
import { getCategory } from "@/data/products";
import { notFound } from "next/navigation";

export default function DirectCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = use(params);
  const category = getCategory(slug);

  if (!category) {
    notFound();
  }

  return <CategoryPage category={category} />;
}
