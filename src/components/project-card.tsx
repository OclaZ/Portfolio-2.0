import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  iconLists?: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  iconLists,
  link,
  image,
  video,
  links,
  className,
}: Props) {
  const mediaContent = (
    <>
      {video && (
        <video
          src={video}
          autoPlay
          loop
          muted
          playsInline
          className="pointer-events-none mx-auto h-40 w-full object-cover object-top" // needed because random black line at bottom of video
        />
      )}
      {image && (
        <Image
          src={image}
          alt={title}
          width={500}
          height={300}
          className="h-40 w-full overflow-hidden object-cover object-top"
        />
      )}
    </>
  );

  return (
    <Card
      className={
        "flex flex-col justify-between overflow-hidden border hover:shadow-lg transition-all duration-300 ease-out h-full"
      }
    >
      {href ? (
        <Link
          href={href}
          className={cn("block cursor-pointer", className)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {mediaContent}
        </Link>
      ) : (
        <div className={cn("block", className)}>{mediaContent}</div>
      )}
      <CardHeader className="px-2">
        <div className="space-y-1">
          <CardTitle className="mt-1 text-base">{title}</CardTitle>
          <time className="font-sans text-xs">{dates}</time>
          <div className="hidden font-sans text-xs underline print:visible">
            {link?.replace("https://", "").replace("www.", "").replace("/", "")}
          </div>
          <Markdown className="mb-0 prose max-w-full text-pretty font-sans text-xs text-muted-foreground dark:prose-invert">
            {description}
          </Markdown>
        </div>
      </CardHeader>
      <CardContent className="mt-auto flex flex-col py-2 px-2">
        <div className="flex items-center">
          {iconLists &&
            iconLists.map((icon, index) => (
              <div
                key={index}
                className="border border-black/[.2] dark:border-white/[.2] rounded-full bg-white dark:bg-black hover:bg-black/10 dark:hover:bg-white/10 lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center"
                style={{
                  transform: `translateX(-${5 * index + 2}px)`,
                }}
              >
                <Image
                  src={icon}
                  alt="icon"
                  width={40}
                  height={40}
                  className="p-2"
                />
              </div>
            ))}
        </div>
      </CardContent>
      <CardFooter className="px-2 pb-2">
        {links && links.length > 0 && (
          <div className="flex flex-row flex-wrap items-start gap-1">
            {links?.map((link, idx) => (
              <Link href={link?.href} key={idx} target="_blank">
                <Badge key={idx} className="flex gap-2 px-2 py-1 text-[10px]">
                  {link.icon}
                  {link.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
