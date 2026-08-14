import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductById, getSimilarProducts } from "@/data/products";
import ProductDetailClient from "./ProductDetailClient";

interface Props {
  params: Promise<{ id: string }>;
}

// Generate Server-side SEO Metadata for search engine crawlers
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "Không tìm thấy sản phẩm - VinaTool",
    };
  }

  return {
    title: `${product.name} | VinaTool`,
    description: product.description.substring(0, 160),
    openGraph: {
      title: product.name,
      description: product.description.substring(0, 160),
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const similarProducts = getSimilarProducts(product, 4);

  return (
    <ProductDetailClient
      initialProduct={product}
      similarProducts={similarProducts}
    />
  );
}
