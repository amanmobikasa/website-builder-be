export const COMPONENT_TEMPLATES: Record<string, string> = {
  // ── Hero ─────────────────────────────────────────────
  'hero.tsx': `import React from 'react';
import { cn } from "@/lib/utils";

export interface HeroProps {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  backgroundImage?: string;
}

export const Hero = ({
  title = "Build Stunning Websites",
  subtitle = "Drag-and-drop your way to a production-ready Next.js application.",
  ctaLabel = "Get Started",
  ctaHref = "#",
  backgroundImage = "",
}: HeroProps) => {
  return (
    <section
        className="relative flex flex-col items-center justify-center min-h-[480px] p-16 text-center rounded-xl overflow-hidden bg-cover bg-center text-primary-foreground"
        style={{
            backgroundImage: backgroundImage ? \`url(\${backgroundImage})\` : undefined,
        }}
    >
        {!backgroundImage && (
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80 z-0" />
        )}
        <div className="relative z-10 flex flex-col items-center">
            <h1 className="text-5xl font-extrabold mb-4 leading-tight">{title}</h1>
            <p className="text-xl max-w-2xl opacity-90 mb-8 leading-relaxed">{subtitle}</p>
            <a
                href={ctaHref}
                className="inline-flex h-12 items-center justify-center rounded-md bg-background text-primary px-8 text-sm font-medium shadow transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
            >
                {ctaLabel}
            </a>
        </div>
    </section>
  );
};
`,

  // ── Container ────────────────────────────────────────
  'container.tsx': `import React from 'react';
import { cn } from "@/lib/utils";

export interface ContainerProps {
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
}

export const Container = ({ maxWidth = 'lg', padding = 'md', children }: ContainerProps) => {
  const maxWidthMap: Record<string, string> = { sm: "max-w-screen-sm", md: "max-w-screen-md", lg: "max-w-screen-lg", xl: "max-w-screen-xl", full: "max-w-full" };
  const paddingMap: Record<string, string> = { none: "p-0", sm: "p-4", md: "p-8", lg: "p-12" };
  
  return (
    <div className={cn("mx-auto min-h-[60px]", maxWidthMap[maxWidth], paddingMap[padding])}>
      {children}
    </div>
  );
};
`,

  // ── Columns ──────────────────────────────────────────
  'columns.tsx': `import React from 'react';
import { cn } from "@/lib/utils";

export const Columns = ({
  columns = "2",
  gap = "md",
  column1, column2, column3, column4
}: any) => {
  const gapMap: Record<string, string> = { sm: "gap-2", md: "gap-4", lg: "gap-8" };
  const colCount = parseInt(columns) || 2;
  const slots = [column1, column2, column3, column4];

  return (
    <div className={cn("grid p-4 min-h-[100px]", gapMap[gap])} style={{ gridTemplateColumns: \`repeat(\${colCount}, 1fr)\` }}>
      {Array.from({ length: colCount }).map((_, i) => (
        <div key={i} className="min-h-[60px]">
          {slots[i]}
        </div>
      ))}
    </div>
  );
};
`,

  // ── Spacer ───────────────────────────────────────────
  'spacer.tsx': `import React from 'react';

export const Spacer = ({ height = 40 }: { height?: number }) => (
  <div style={{ height: \`\${height}px\`, width: "100%" }} />
);
`,

  // ── Heading ──────────────────────────────────────────
  'heading.tsx': `import React from 'react';
import { cn } from "@/lib/utils";

export interface HeadingProps {
  text?: string;
  level?: 'h1' | 'h2' | 'h3' | 'h4';
  align?: 'left' | 'center' | 'right';
}

export const Heading = ({ text = "Heading", level = "h2", align = "left" }: HeadingProps) => {
    const sizeMap: Record<string, string> = { h1: "text-4xl", h2: "text-3xl", h3: "text-2xl", h4: "text-xl" };
    return React.createElement(
        level,
        {
            className: cn("scroll-m-20 font-bold tracking-tight mb-2", sizeMap[level]),
            style: { textAlign: align }
        },
        text
    );
};
`,

  // ── Paragraph ────────────────────────────────────────
  'paragraph.tsx': `import React from 'react';

export const Paragraph = ({ text = "Lorem ipsum...", align = "left" }: any) => (
    <p style={{ textAlign: align }} className="leading-7 text-muted-foreground my-2">
        {text}
    </p>
);
`,

  // ── ButtonBlock ──────────────────────────────────────
  'button-block.tsx': `import React from 'react';
import { cn } from "@/lib/utils";

export const ButtonBlock = ({
  label = "Click Me",
  variant = "default",
  size = "default",
  href = "#"
}: any) => {
  return (
    <a
        href={href}
        className={cn(
            "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
            {
                "bg-primary text-primary-foreground shadow hover:bg-primary/90": variant === "default",
                "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80": variant === "secondary",
                "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground": variant === "outline",
                "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90": variant === "destructive",
                "hover:bg-accent hover:text-accent-foreground": variant === "ghost",
                "h-9 px-4 py-2 text-sm": size === "default",
                "h-8 px-3 text-xs": size === "sm",
                "h-10 px-8": size === "lg",
            }
        )}
    >
        {label}
    </a>
  );
};
`,

  // ── CardBlock ────────────────────────────────────────
  'card-block.tsx': `import React from 'react';

export const CardBlock = ({ title = "Card Title", description = "Desc", imageUrl = "" }: any) => (
    <div className="rounded-xl border bg-card text-card-foreground shadow">
        {imageUrl && <div className="h-48 w-full bg-cover bg-center" style={{ backgroundImage: \`url(\${imageUrl})\` }} />}
        <div className="p-6">
            <h3 className="font-semibold leading-none tracking-tight mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
    </div>
);
`,

  // ── Navbar ───────────────────────────────────────────
  'navbar.tsx': `import React from 'react';

export const Navbar = ({ brand = "My Site", links = [] }: any) => (
    <nav className="flex items-center justify-between p-4 md:p-6 bg-background border-b border-border">
        <span className="font-bold text-lg">{brand}</span>
        <div className="flex gap-6">
            {links.map((link: any, i: number) => (
                <a key={i} href={link.href} className="text-sm font-medium transition-colors hover:text-primary text-muted-foreground">{link.label}</a>
            ))}
        </div>
    </nav>
);
`,

  // ── Footer ───────────────────────────────────────────
  'footer.tsx': `import React from 'react';

export const Footer = ({ text = "© 2026 My Site", links = [] }: any) => (
    <footer className="flex flex-col md:flex-row items-center justify-between p-8 bg-muted text-muted-foreground text-sm">
        <span>{text}</span>
        <div className="flex gap-4 mt-4 md:mt-0">
            {links.map((link: any, i: number) => (
                <a key={i} href={link.href} className="hover:text-foreground transition-colors">{link.label}</a>
            ))}
        </div>
    </footer>
);
`,

  // ── ImageBlock ───────────────────────────────────────
  'image-block.tsx': `import React from 'react';

export const ImageBlock = ({ src = "https://placehold.co/800x400", alt = "Image", width = "100%", height = "auto", rounded = true }: any) => (
  <img
    src={src}
    alt={alt}
    style={{
      width: width,
      height: height,
      borderRadius: rounded ? "0.75rem" : "0",
      objectFit: "cover",
      display: "block"
    }}
  />
);
`,

  // ── UI Components ────────────────────────────────────
  'ui/button.tsx': `import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
`,

  'ui/carousel.tsx': `"use client"

import * as React from "react"
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselOptions = UseCarouselParameters[0]
type CarouselPlugin = UseCarouselParameters[1]

type CarouselProps = {
  opts?: CarouselOptions
  plugins?: CarouselPlugin
  orientation?: "horizontal" | "vertical"
  setApi?: (api: CarouselApi) => void
}

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]
  api: ReturnType<typeof useEmblaCarousel>[1]
  scrollPrev: () => void
  scrollNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
} & CarouselProps

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />")
  }

  return context
}

function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & CarouselProps) {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y",
    },
    plugins
  )
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)

  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return
    setCanScrollPrev(api.canScrollPrev())
    setCanScrollNext(api.canScrollNext())
  }, [])

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev()
  }, [api])

  const scrollNext = React.useCallback(() => {
    api?.scrollNext()
  }, [api])

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        scrollPrev()
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        scrollNext()
      }
    },
    [scrollPrev, scrollNext]
  )

  React.useEffect(() => {
    if (!api || !setApi) return
    setApi(api)
  }, [api, setApi])

  React.useEffect(() => {
    if (!api) return
    onSelect(api)
    api.on("reInit", onSelect)
    api.on("select", onSelect)

    return () => {
      api?.off("select", onSelect)
    }
  }, [api, onSelect])

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api: api,
        opts,
        orientation:
          orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}
    >
      <div
        onKeyDownCapture={handleKeyDown}
        className={cn("relative", className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { carouselRef, orientation } = useCarousel()

  return (
    <div
      ref={carouselRef}
      className="overflow-hidden"
      data-slot="carousel-content"
    >
      <div
        className={cn(
          "flex",
          orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
          className
        )}
        {...props}
      />
    </div>
  )
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  const { orientation } = useCarousel()

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "pl-4" : "pt-4",
        className
      )}
      {...props}
    />
  )
}

function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()

  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={cn(
        "absolute size-8 rounded-full",
        orientation === "horizontal"
          ? "top-1/2 -left-12 -translate-y-1/2"
          : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      {...props}
    >
      <ArrowLeft />
      <span className="sr-only">Previous slide</span>
    </Button>
  )
}

function CarouselNext({
  className,
  variant = "outline",
  size = "icon",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollNext, canScrollNext } = useCarousel()

  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn(
        "absolute size-8 rounded-full",
        orientation === "horizontal"
          ? "top-1/2 -right-12 -translate-y-1/2"
          : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <ArrowRight />
      <span className="sr-only">Next slide</span>
    </Button>
  )
}

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
}
`,

  // ── Carousel Block ───────────────────────────────────
  'carousel-block.tsx': `import React from "react";
import { cn } from "@/lib/utils";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";

export const CarouselBlock = ({ items = [], height = "500px", autoPlay = false }: any) => {
    return (
        <Carousel className="w-full relative group" opts={{ loop: true }}>
            <CarouselContent>
                {(items ?? []).map((item: any, i: number) => (
                    <CarouselItem key={i} className="relative w-full">
                        <div
                            className="relative overflow-hidden bg-cover bg-center"
                            style={{ height: height || "500px", backgroundImage: \`url(\${item.image})\` }}
                        >
                            {/* Overlay */}
                            {item.overlay && (
                                <div className="absolute inset-0 bg-black/40 transition-opacity" />
                            )}

                            {/* Content */}
                            <div className={cn(
                                "absolute inset-0 flex flex-col justify-center p-12 text-white",
                                {
                                    "items-start text-left": item.align === "left",
                                    "items-center text-center": item.align === "center",
                                    "items-end text-right": item.align === "right",
                                }
                            )}>
                                <div className="max-w-3xl space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                    {item.heading && (
                                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4 drop-shadow-md">
                                            {item.heading}
                                        </h2>
                                    )}
                                    {item.description && (
                                        <p className="text-lg md:text-xl text-gray-100 max-w-xl mb-8 drop-shadow-sm leading-relaxed">
                                            {item.description}
                                        </p>
                                    )}
                                    <div className="flex flex-wrap gap-4">
                                        {item.primaryCta && (
                                            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg">
                                                <a href={item.primaryCtaLink || "#"}>{item.primaryCta}</a>
                                            </Button>
                                        )}
                                        {item.secondaryCta && (
                                            <Button asChild variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 hover:text-white shadow-lg">
                                                <a href={item.secondaryCtaLink || "#"}>{item.secondaryCta}</a>
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="left-4 bg-background/50 hover:bg-background/80 border-none text-white backdrop-blur-sm" />
            <CarouselNext className="right-4 bg-background/50 hover:bg-background/80 border-none text-white backdrop-blur-sm" />
        </Carousel>
    );
};
`,
};
