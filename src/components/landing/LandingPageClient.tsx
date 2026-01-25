'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Autoplay from 'embla-carousel-autoplay';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import Logo from '@/components/Logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Check, Shield } from 'lucide-react';

const bannerImages = [
  PlaceHolderImages.find(p => p.id === 'landing-banner-1')!,
  PlaceHolderImages.find(p => p.id === 'landing-banner-2')!,
  PlaceHolderImages.find(p => p.id === 'landing-banner-3')!,
];

const bannerContent = [
    {
        headline: "AI-Powered Compliance Simplified",
        description: "Instantly analyze legal documents, identify obligations, and close compliance gaps with our intelligent platform.",
        image: bannerImages[0]
    },
    {
        headline: "Never Miss a Critical Deadline",
        description: "Automate compliance tracking with smart calendars and timely alerts, ensuring you're always ahead of requirements.",
        image: bannerImages[1]
    },
    {
        headline: "Centralize Your Corporate Compliance",
        description: "Manage documents, track obligations, and oversee all your business entities from a single, secure dashboard.",
        image: bannerImages[2]
    }
]

const features = [
    {
        title: "AI Document Summary",
        description: "Get easy-to-understand summaries of complex legal and compliance documents in seconds.",
        icon: <Check className="h-6 w-6 text-primary" />
    },
    {
        title: "Obligation Tracking",
        description: "Automatically extract deadlines and tasks from your documents so you never miss a requirement.",
        icon: <Check className="h-6 w-6 text-primary" />
    },
    {
        title: "Gap Analysis",
        description: "Compare your business practices against legal documents to identify and fix compliance gaps.",
        icon: <Check className="h-6 w-6 text-primary" />
    }
]

export function LandingPageClient() {
    const plugin = React.useRef(
        Autoplay({ delay: 5000, stopOnInteraction: true })
    );

    return (
        <div className="flex min-h-screen flex-col bg-background">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-sm">
                <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
                    <Link href="/" className="flex items-center gap-2">
                        <Logo className="h-8 w-8 text-primary" />
                        <span className="text-xl font-bold text-foreground">corpnet</span>
                    </Link>
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" asChild>
                            <Link href="/login">Log In</Link>
                        </Button>
                        <Button asChild>
                            <Link href="/login">Get Started <ArrowRight className="ml-2 h-4 w-4"/></Link>
                        </Button>
                    </div>
                </div>
            </header>

            <main className="flex-grow">
                {/* Hero Section with Carousel */}
                <section className="relative w-full h-[70vh] overflow-hidden">
                    <Carousel
                        plugins={[plugin.current]}
                        className="w-full h-full"
                        onMouseEnter={plugin.current.stop}
                        onMouseLeave={plugin.current.reset}
                        opts={{ loop: true }}
                    >
                        <CarouselContent className="h-full">
                            {bannerContent.map((content, index) => (
                                <CarouselItem key={index} className="h-full">
                                    <div className="relative h-full w-full">
                                        <Image
                                            src={content.image.imageUrl}
                                            alt={content.image.description}
                                            fill
                                            className="object-cover"
                                            data-ai-hint={content.image.imageHint}
                                            priority={index === 0}
                                        />
                                        <div className="absolute inset-0 bg-black/60" />
                                        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
                                            <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4 max-w-4xl">
                                                {content.headline}
                                            </h1>
                                            <p className="text-lg md:text-xl max-w-2xl mb-8">
                                                {content.description}
                                            </p>
                                            <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                                                <Link href="/login">
                                                    Start Your Free Analysis
                                                    <ArrowRight className="ml-2 h-5 w-5" />
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                    </Carousel>
                </section>

                {/* Features Section */}
                <section className="py-16 sm:py-24 bg-background">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="text-center mb-12">
                             <p className="text-primary font-semibold">FEATURES</p>
                            <h2 className="text-3xl md:text-4xl font-bold font-headline">Stay Ahead of Compliance</h2>
                            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                                Our platform provides all the tools you need to manage corporate compliance effortlessly.
                            </p>
                        </div>
                        <div className="grid gap-8 md:grid-cols-3">
                            {features.map((feature, index) => (
                                <div key={index} className="text-center p-6 rounded-lg border bg-card">
                                    <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                    <p className="text-muted-foreground">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                 {/* CTA Section */}
                <section className="py-16 sm:py-24 bg-secondary">
                    <div className="container mx-auto px-4 md:px-6 text-center">
                         <Shield className="h-12 w-12 text-primary mx-auto mb-4"/>
                        <h2 className="text-3xl md:text-4xl font-bold font-headline">Ready to Secure Your Compliance?</h2>
                        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                           Join today and transform how you manage corporate legal requirements. 
                           Get started in minutes.
                        </p>
                        <Button size="lg" className="mt-8" asChild>
                            <Link href="/login">
                                Get Started Now
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-primary text-primary-foreground">
                 <div className="container mx-auto py-12 px-4 md:px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                        <div>
                             <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                                <Logo className="h-8 w-8" />
                                <span className="text-xl font-bold">corpnet</span>
                            </div>
                            <p className="max-w-sm">Your partner in corporate compliance. Simplified.</p>
                        </div>
                        <div className="flex gap-x-6 gap-y-4 mt-8 md:mt-0">
                            <Link href="#" className="hover:underline">About</Link>
                            <Link href="#" className="hover:underline">Pricing</Link>
                            <Link href="#" className="hover:underline">Contact</Link>
                            <Link href="#" className="hover:underline">Privacy</Link>
                            <Link href="#" className="hover:underline">Terms</Link>
                        </div>
                    </div>
                    <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/80">
                         <p>CorpNet is a document filing service and cannot provide you with legal, tax, or financial advice.</p>
                        <p className="mt-2">© {new Date().getFullYear()} CorpNet, Incorporated. All Rights Reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
