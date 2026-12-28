import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CommandMenu } from "@/components/command-menu";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { DownloadIcon, GlobeIcon, MailIcon, PhoneIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import type { ResumeData, ResumeLabels } from "@/data/types";
import { GitHubIcon, LinkedInIcon, YouTubeIcon } from "@/components/icons";

const icons = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  YouTube: YouTubeIcon,
};

interface Props {
  data: ResumeData;
  labels: ResumeLabels;
  langSwitch: {
    href: string;
    label: string;
    title: string;
  };
}

export function Resume({ data, labels, langSwitch }: Props) {
  function linkProjects(text: string) {
    return text
      .split(/\b(KI Navigator|arlou|MensorAI|Lumacite)\b/)
      .map((part, index) => {
        const href =
          part === "KI Navigator"
            ? "https://www.onestoptransformation.com/ki-navigator-app"
            : data.projects.find((project) => project.title === part)?.link
                ?.href;
        return href ? (
          <a key={index} href={href} className="underline hover:no-underline">
            {part}
          </a>
        ) : (
          part
        );
      });
  }

  return (
    <>
      <main className="container relative mx-auto scroll-my-12 overflow-auto p-4 md:p-16 print:p-12">
        <section className="mx-auto w-full max-w-2xl space-y-8 bg-white print:space-y-6">
          <div className="grid grid-cols-[1fr_auto] items-start gap-x-3 sm:items-center">
            <div className="min-w-0 space-y-1.5">
              <h1 className="text-2xl font-bold">{data.name}</h1>
              <p className="max-w-md text-pretty font-mono text-sm text-muted-foreground">
                {data.about}
              </p>
              <p className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <GlobeIcon className="size-3 shrink-0" aria-hidden />
                {data.location}
              </p>
            </div>
            <div className="col-span-2 row-start-2 flex flex-wrap items-center gap-2 pt-3 sm:col-span-1 print:hidden">
              <Button asChild size="sm" className="h-9 gap-2 px-3 text-sm">
                <a href={data.pdf} download>
                  <DownloadIcon className="size-4" aria-hidden />
                  {labels.download}
                </a>
              </Button>
              <div className="flex flex-wrap gap-1 font-mono text-sm text-muted-foreground">
                {data.contact.email ? (
                  <Button
                    className="size-8"
                    variant="outline"
                    size="icon"
                    asChild
                  >
                    <a
                      href={`mailto:${data.contact.email}`}
                      aria-label={data.contact.email}
                    >
                      <MailIcon className="size-4" />
                    </a>
                  </Button>
                ) : null}
                {data.contact.tel ? (
                  <Button
                    className="size-8"
                    variant="outline"
                    size="icon"
                    asChild
                  >
                    <a
                      href={`tel:${data.contact.tel}`}
                      aria-label={data.contact.tel}
                    >
                      <PhoneIcon className="size-4" />
                    </a>
                  </Button>
                ) : null}
                {data.contact.social.map((social) => {
                  const Icon = icons[social.name];
                  return (
                    <Button
                      key={social.name}
                      className="size-8"
                      variant="outline"
                      size="icon"
                      asChild
                    >
                      <a href={social.url} aria-label={social.name}>
                        <Icon className="size-4" />
                      </a>
                    </Button>
                  );
                })}
                <Button
                  className="size-8 text-xs font-semibold"
                  variant="outline"
                  size="icon"
                  asChild
                >
                  <Link href={langSwitch.href} title={langSwitch.title}>
                    {langSwitch.label}
                  </Link>
                </Button>
              </div>
            </div>
            <div className="hidden flex-col gap-x-1 font-mono text-sm text-muted-foreground print:flex">
              {data.contact.email ? (
                <a href={`mailto:${data.contact.email}`}>
                  <span className="underline">{data.contact.email}</span>
                </a>
              ) : null}
              {data.contact.tel ? (
                <a href={`tel:${data.contact.tel}`}>
                  <span className="underline">{data.contact.tel}</span>
                </a>
              ) : null}
            </div>
            <Avatar className="col-start-2 row-start-1 size-16 sm:row-[1/3] sm:size-28">
              <AvatarImage alt={data.name} src={data.avatarUrl} />
              <AvatarFallback>{data.initials}</AvatarFallback>
            </Avatar>
          </div>
          <Section>
            <h2 className="text-xl font-bold">{labels.about}</h2>
            {[data.profile, ...data.summary.split("\n\n")].map(
              (paragraph, i) => (
                <p
                  key={i}
                  className="text-pretty font-mono text-sm text-muted-foreground"
                >
                  {linkProjects(paragraph)}
                </p>
              ),
            )}
          </Section>
          <Section>
            <h2 className="text-xl font-bold">{labels.workExperience}</h2>
            {data.work.map((work) => {
              return (
                <Card key={`${work.company}-${work.title}`}>
                  <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-base">
                      <h3 className="inline-flex flex-wrap items-center gap-1 font-semibold leading-none">
                        {work.link ? (
                          <a className="hover:underline" href={work.link}>
                            {work.company}
                          </a>
                        ) : (
                          work.company
                        )}

                        <span className="inline-flex flex-wrap gap-1">
                          {work.badges.map((badge) => (
                            <Badge
                              variant="secondary"
                              className="align-middle text-xs"
                              key={badge}
                            >
                              {badge}
                            </Badge>
                          ))}
                        </span>
                      </h3>
                      <div className="text-sm tabular-nums text-gray-500">
                        {work.start} - {work.end}
                      </div>
                    </div>

                    <h4 className="font-mono text-sm leading-none">
                      {work.title}
                    </h4>
                  </CardHeader>
                  <CardContent className="mb-6 mt-2 text-xs">
                    {work.description.split("\n").map((paragraph) => (
                      <p key={paragraph} className="mt-2 first:mt-0">
                        {linkProjects(paragraph)}
                      </p>
                    ))}
                    {work.highlights ? (
                      <ul className="ml-4 mt-4 list-disc space-y-1 text-muted-foreground">
                        {work.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    ) : null}
                  </CardContent>
                </Card>
              );
            })}
          </Section>
          <Section>
            <h2 className="text-xl font-bold">{labels.education}</h2>
            {data.education.map((education) => {
              return (
                <Card key={education.school}>
                  <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-base">
                      <h3 className="font-semibold leading-none">
                        {education.school}
                      </h3>
                      <div className="text-sm tabular-nums text-gray-500">
                        {education.start} - {education.end}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="mt-2">{education.degree}</CardContent>
                </Card>
              );
            })}
          </Section>
          <Section>
            <h2 className="text-xl font-bold">{labels.skills}</h2>
            <div className="flex flex-wrap gap-1">
              {data.skills.map((skill) => {
                return <Badge key={skill}>{skill}</Badge>;
              })}
            </div>
          </Section>

          <Section className="print-force-new-page scroll-mb-16">
            <h2 className="text-xl font-bold">{labels.projects}</h2>
            <div className="-mx-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 print:grid-cols-3 print:gap-2">
              {data.projects.map((project) => {
                return (
                  <ProjectCard
                    key={project.title}
                    title={project.title}
                    description={project.description}
                    tags={project.techStack}
                    link={project.link?.href}
                  />
                );
              })}
            </div>
          </Section>
        </section>

        <CommandMenu
          labels={labels.commands}
          pdf={{ url: data.pdf, title: labels.download }}
          links={[
            {
              url: data.personalWebsiteUrl,
              title: labels.personalWebsite,
            },
            ...data.contact.social.map((socialMediaLink) => ({
              url: socialMediaLink.url,
              title: socialMediaLink.name,
            })),
          ]}
        />
      </main>
      <footer className="container relative mx-auto scroll-my-12 overflow-auto p-4 md:p-16 print:p-12">
        <section className="mx-auto w-full max-w-2xl space-y-8 bg-white print:space-y-6">
          <p className="max-w-md items-center text-pretty font-mono text-xs text-muted-foreground">
            <Link
              className="inline-flex gap-x-1.5 align-baseline leading-none hover:underline"
              href="/privacy"
            >
              {labels.privacyPolicy}
            </Link>
          </p>
        </section>
      </footer>
    </>
  );
}
