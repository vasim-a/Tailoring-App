'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getCustomerById, Customer } from '@/lib/auth';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { StatusTracker } from '@/components/StatusTracker';
import { Button } from '@/components/ui/Button';
import { LogOut, Package } from 'lucide-react';

export default function UserDashboardPage() {
    const [customer, setCustomer] = useState<Customer | null>(null);
    const router = useRouter();

    useEffect(() => {
        const userId = localStorage.getItem('userId');
        if (!userId) {
            router.push('/user/login');
            return;
        }
        const data = getCustomerById(userId);
        if (data) {
            setCustomer(data);
        } else {
            router.push('/user/login');
        }
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem('userId');
        router.push('/');
    };

    if (!customer) return null;

    return (
        <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-100 via-background to-background dark:from-purple-950 dark:via-background dark:to-background p-8 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
            </div>

            <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
                            Hello, {customer.name}
                        </h1>
                        <p className="text-muted-foreground text-lg">Here is the current status of your order.</p>
                    </div>
                    <Button
                        variant="outline"
                        onClick={handleLogout}
                        className="gap-2 border-primary/20 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 transition-all duration-300"
                    >
                        <LogOut className="h-4 w-4" />
                        Logout
                    </Button>
                </div>

                <Card className="border-primary/10 shadow-2xl overflow-hidden bg-card/60 backdrop-blur-xl animate-in zoom-in-95 duration-500 delay-150">
                    <div className="h-2 bg-gradient-to-r from-primary via-purple-500 to-pink-500 animate-gradient-x" />
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="flex items-center gap-3 text-2xl">
                                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                    <Package className="h-6 w-6" />
                                </div>
                                Order Status
                            </CardTitle>
                            <div className="text-right">
                                <p className="text-sm text-muted-foreground">Expected Delivery</p>
                                <p className="font-bold text-lg text-primary">{customer.expectedDeliveryDate}</p>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-8">
                        <StatusTracker currentStatus={customer.status} />

                        <div className="mt-10 p-6 bg-muted/30 rounded-xl border border-primary/5 space-y-4 backdrop-blur-sm">
                            <h3 className="text-lg font-semibold flex items-center gap-2">
                                <div className="w-1 h-6 bg-primary rounded-full" />
                                Order Details
                            </h3>
                            <div className="grid grid-cols-2 gap-8 text-sm">
                                <div className="space-y-1">
                                    <p className="text-muted-foreground">Order Date</p>
                                    <p className="text-foreground font-medium text-lg">{customer.orderDate}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-muted-foreground">Order ID</p>
                                    <p className="text-foreground font-medium text-lg font-mono tracking-wider">#{customer.id.toUpperCase()}</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
