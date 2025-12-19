import Link from "next/link";
import Image from "next/image";
import { GravityContainer, MagneticElement, DriftText } from "@/components/motion";
import { Reveal, FracturedSection, AsymmetricGrid, GridItem } from "@/components/layout";
import { CodeBlock } from "./CodeBlock";

export const MDXComponents = {
    // Native overrides
    a: ({ href, children, ...props }: any) => {
        if (href?.startsWith("/")) {
            return (
                <Link href={href} {...props} className="text-bone hover:text-accent transition-colors border-b border-bone/20 hover:border-accent">
                    {children}
                </Link>
            );
        }
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" {...props} className="text-bone hover:text-accent transition-colors border-b border-bone/20 hover:border-accent">
                {children}
            </a>
        );
    },
    img: (props: any) => (
        <Reveal mode="scale" className="my-8">
            <span className="relative block w-full aspect-video rounded-sm overflow-hidden border border-ash/20">
                <Image
                    {...props}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                />
            </span>
        </Reveal>
    ),
    h1: (props: any) => <h1 {...props} className="text-3xl md:text-4xl text-bone font-light mt-12 mb-6" />,
    h2: (props: any) => <h2 {...props} className="text-2xl md:text-3xl text-bone font-light mt-10 mb-5" />,
    h3: (props: any) => <h3 {...props} className="text-xl md:text-2xl text-bone font-light mt-8 mb-4" />,
    p: (props: any) => <p {...props} className="mb-6 leading-relaxed text-stone font-light text-lg" />,
    ul: (props: any) => <ul {...props} className="list-disc list-outside mb-6 ml-6 space-y-2 text-stone font-light" />,
    ol: (props: any) => <ol {...props} className="list-decimal list-outside mb-6 ml-6 space-y-2 text-stone font-light" />,
    blockquote: (props: any) => (
        <GravityContainer>
            <blockquote {...props} className="border-l-2 border-accent pl-6 py-2 my-8 text-xl italic text-bone/80 bg-ash/5 rounded-r-lg" />
        </GravityContainer>
    ),
    code: (props: any) => (
        <code {...props} className="font-mono text-sm bg-ash/10 text-accent px-1.5 py-0.5 rounded" />
    ),
    pre: (props: any) => <CodeBlock {...props} />,

    // Custom Components
    Reveal,
    GravityContainer,
    MagneticElement,
    DriftText,
    FracturedSection,
    AsymmetricGrid,
    GridItem,
};
