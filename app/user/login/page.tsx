'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';
import { loginCustomer } from '@/lib/auth';
import { User } from 'lucide-react';

export default function UserLoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        const customer = loginCustomer(email, password);
        if (customer) {
            // Simulate session
            localStorage.setItem('userId', customer.id);
            router.push('/user/dashboard');
        } else {
            setError('Invalid credentials');
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-100 via-background to-background dark:from-purple-950 dark:via-background dark:to-background p-4 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-700" />
            </div>

            <Card className="w-full max-w-md border-primary/10 shadow-2xl bg-card/60 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-500">
                <CardHeader className="space-y-2 flex flex-col items-center pb-8">
                    <div className="p-4 rounded-full bg-gradient-to-br from-primary/10 to-purple-500/10 text-primary mb-4 shadow-inner ring-1 ring-primary/20">
                        <User className="w-10 h-10" />
                    </div>
                    <CardTitle className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">Welcome Back</CardTitle>
                    <CardDescription className="text-center text-base">
                        Enter your credentials to access your dashboard
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleLogin}>
                    <CardContent className="space-y-6">
                        <div className="space-y-2 group">
                            <Input
                                type="email"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="h-12 bg-background/50 border-muted-foreground/20 focus:border-primary transition-all duration-300 group-hover:border-primary/50"
                            />
                        </div>
                        <div className="space-y-2 group">
                            <Input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="h-12 bg-background/50 border-muted-foreground/20 focus:border-primary transition-all duration-300 group-hover:border-primary/50"
                            />
                        </div>
                        {error && (
                            <div className="p-3 rounded-md bg-destructive/10 text-destructive text-sm text-center animate-in fade-in slide-in-from-top-2">
                                {error}
                            </div>
                        )}
                    </CardContent>
                    <CardFooter className="pb-8">
                        <Button type="submit" className="w-full h-12 text-lg bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-[1.02]">
                            Sign In
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
