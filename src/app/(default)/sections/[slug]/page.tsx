import Breadcrumbs from "@components/breadcrumb";
import GlobalSection from "@components/globalSection";
import ShowSectionProducts from "@components/section/showSectionProducts";
import React from "react";

export async function generateMetadata({ params }: any) {
  return {
    title: `Buy ${params.slug} Exam Preparation Books at Amazing Deals`,
    description: ` Get ${params.slug} exam preparation books at amazing deals. Find the top study guides and materials to boost your success. Shop now for the best offer!`,
    keywords: `best book for ${params.slug} exams, buy online books for ${params.slug} exams, ${params.slug} exam books, online purchase books for ${params.slug} exams, buy books for ${params.slug} exams`,
    alternates: {
      canonical: `/promotions/${params.slug}`,
    },
  };
}

export default async function Promotions({
  params
}: {
  params: { slug: string };
  searchParams?: { [type: string]: string };
}) {
  return (
    <>
      <div className="mb-10 mt-8">
        <Breadcrumbs currentPageTitle={params.slug} />
      </div>

      <GlobalSection className="px-3 lg:px-0">
        <ShowSectionProducts
          slug={params.slug}
        />
      </GlobalSection>
    </>
  );
}
