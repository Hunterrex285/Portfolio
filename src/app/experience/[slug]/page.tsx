import { caseStudyRoute } from "@/components/case-study/case-study-page";
import { studyParams } from "@/content/case-studies";

export const dynamicParams = false;

export function generateStaticParams() {
  return studyParams("experience");
}

const route = caseStudyRoute("experience");

export const generateMetadata = route.generateMetadata;
export default route.Page;
