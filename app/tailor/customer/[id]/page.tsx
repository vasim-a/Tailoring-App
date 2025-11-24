'use client';

import { useParams } from 'next/navigation';
import { getCustomerById } from '@/lib/auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { StatusTracker } from '@/components/StatusTracker';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { ArrowLeft, Calendar, Ruler } from 'lucide-react';

export default function CustomerDetailsPage() {
    const params = useParams();
    const id = params.id as string;
    const customer = getCustomerById(id);

    if (!customer) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center space-y-4">
                    <h1 className="text-2xl font-bold">Customer Not Found</h1>
                    <Link href="/tailor/dashboard">
                        <Button>Return to Dashboard</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-muted/30 p-8">
            <div className="max-w-3xl mx-auto space-y-8">
                <div className="flex items-center gap-4">
                    <Link href="/tailor/dashboard">
                        <Button variant="ghost" size="icon">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">{customer.name}</h1>
                        <p className="text-muted-foreground">{customer.email} • {customer.phone}</p>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Ruler className="h-5 w-5 text-primary" />
                            Measurement Details
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            {Object.entries(customer.measurements).map(([key, value]) => (
                                <div key={key} className="space-y-1">
                                    <p className="text-sm text-muted-foreground capitalize">
                                        {key.replace(/([A-Z])/g, ' $1').trim()}
                                    </p>
                                    <p className="text-xl font-medium">{value}"</p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Calendar className="h-5 w-5 text-primary" />
                            Order Status & Dates
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        <div className="grid grid-cols-2 gap-8">
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Order Date</p>
                                <p className="text-lg font-medium">{customer.orderDate}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">Expected Delivery</p>
                                <p className="text-lg font-medium">{customer.expectedDeliveryDate}</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <p className="text-sm font-medium">Current Status</p>
                            <StatusTracker currentStatus={customer.status} />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
