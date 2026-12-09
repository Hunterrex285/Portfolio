import Image from "next/image";
import portrait from "../../../public/images/about-portrait.png";
import { profile } from "@/content/profile";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-primary text-foreground">
      <div className="mx-auto max-w-content px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
        <p className="mb-3 font-mono text-xs text-white">04 / THE PERSON BEHIND THE WORK</p>
        <h2 id="about-title" className="font-display text-3xl text-white uppercase sm:text-4xl">About.</h2>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          <figure className="relative aspect-[843/1264] w-full max-w-xs overflow-hidden border border-border bg-white lg:col-span-4 lg:aspect-auto lg:max-w-none">
            <Image
              src={portrait}
              alt="ASCII-style portrait of Saumyal Baranwal"
              fill
              sizes="(min-width: 1440px) 420px, (min-width: 1024px) 33vw, (min-width: 352px) 320px, calc(100vw - 32px)"
              className="origin-bottom scale-125 object-contain object-bottom"
            />
          </figure>
          <div className="min-w-0 border border-border bg-white p-4 sm:p-6 lg:col-span-8 lg:p-8">
            <h3 className="max-w-2xl text-[clamp(1.5rem,3vw,2.5rem)] leading-tight font-medium">
              {profile.headline}
            </h3>
            <div className="mt-4 max-w-2xl space-y-3 leading-relaxed">
              {profile.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <dl className="mt-6 grid gap-4 border-y border-border py-5 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-xs uppercase">Education</dt>
                <dd className="mt-1">{profile.education}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase">Interests</dt>
                <dd className="mt-1">{profile.interests}</dd>
              </div>
            </dl>
            <ul aria-label="Activities and achievements" className="mt-5 grid list-disc gap-x-6 gap-y-2 pl-5 text-sm sm:grid-cols-2">
              {profile.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
