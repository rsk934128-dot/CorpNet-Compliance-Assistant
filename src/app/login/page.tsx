'use client';

import { useAuth } from '@/firebase';
import { Button } from '@/components/ui/button';
import Logo from '@/components/Logo';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useUser } from '@/firebase';
import { Loader2, Menu, Search } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

function GoogleIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px">
            <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
            <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
            <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.655-3.344-11.13-7.962l-6.571,4.819C9.656,39.663,16.318,44,24,44z" />
            <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C43.021,36.687,44,34.008,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
        </svg>
    );
}

export default function LoginPage() {
    const auth = useAuth();
    const router = useRouter();
    const { user, isUserLoading } = useUser();

    useEffect(() => {
        if (user) {
            router.replace('/dashboard');
        }
    }, [user, router]);

    const handleGoogleSignIn = async () => {
        if (!auth) return;
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
            router.push('/dashboard');
        } catch (error) {
            console.error("Error signing in with Google: ", error);
        }
    };

    if (isUserLoading || user) {
        return (
          <div className="flex h-screen w-screen items-center justify-center bg-background">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        );
    }

    return (
        <div className="flex min-h-screen flex-col bg-background">
            <header className="flex h-20 shrink-0 items-center justify-between border-b bg-card px-6">
                <div className="flex items-center gap-2">
                    <div className="h-8 w-8 text-primary">
                        <Logo />
                    </div>
                    <span className="text-xl font-bold text-foreground">corpnet</span>
                </div>
                <div className="flex items-center gap-4">
                    <Search className="h-6 w-6 text-muted-foreground" />
                    <Menu className="h-6 w-6 text-muted-foreground" />
                </div>
            </header>
            <main className="flex-grow flex items-center justify-center p-4">
                <Card className="w-full max-w-md shadow-xl">
                    <CardHeader className="text-center">
                        <div className="mx-auto mb-4 h-12 w-12 text-primary">
                            <Logo />
                        </div>
                        <CardTitle className="font-headline text-3xl font-bold">Welcome to CorpNet</CardTitle>
                        <CardDescription>Please sign in to continue</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button onClick={handleGoogleSignIn} className="w-full text-base" size="lg">
                            <GoogleIcon />
                            <span className="ml-2">Sign in with Google</span>
                        </Button>
                    </CardContent>
                    <CardFooter className="justify-center pt-4">
                        <p className="text-center text-xs text-muted-foreground">
                            By signing in, you agree to our Terms of Service and Privacy Policy.
                        </p>
                    </CardFooter>
                </Card>
            </main>
            <footer className="shrink-0 bg-primary py-4 px-6 text-center text-sm text-primary-foreground">
                <div className="container mx-auto flex flex-wrap justify-center gap-x-6 gap-y-2">
                    <a href="#" className="hover:underline">Inter</a>
                    <a href="#" className="hover:underline">Privacy Policy</a>
                    <a href="#" className="hover:underline">Terms</a>
                    <a href="#" className="hover:underline">Privacy</a>
                    <a href="#" className="hover:underline">Privacy Policy</a>
                    <a href="#" className="hover:underline">Copyright</a>
                </div>
            </footer>
        </div>
    );
}
