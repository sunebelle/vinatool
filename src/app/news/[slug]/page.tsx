import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTICLES } from "@/data/articles";
import ArticleDetailClient from "./ArticleDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: "Không tìm thấy bài viết - VinaTool",
    };
  }

  return {
    title: `${article.title} | VinaTool Cẩm Nang`,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      images: [{ url: article.image }],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return <ArticleDetailClient article={article} />;
}
