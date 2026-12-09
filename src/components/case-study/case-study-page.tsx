import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findStudy } from "@/content/case-studies";
import type { CaseStudyGroup } from "@/content/case-studies/types";
import { portfolioName } from "@/content/home";
import { CaseStudyLayout } from "./case-study-layout";

type RouteProps = { params: Promise<{ slug: string }> };

export function caseStudyRoute(group: CaseStudyGroup) {
  async function getStudy({ params }: RouteProps) {
    const { slug } = await params;
    return findStudy(group, slug) ?? notFound();
  }

  return {
    async generateMetadata(props: RouteProps): Promise<Metadata> {
      const study = await getStudy(props);
      return { title: `${study.title} | ${portfolioName}`, description: study.summary };
    },
    async Page(props: RouteProps) {
      return <CaseStudyLayout study={await getStudy(props)} />;
    },
  };
}
