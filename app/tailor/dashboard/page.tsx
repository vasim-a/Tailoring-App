'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Tooltip } from '@/components/ui/Tooltip';
import { searchCustomers, Customer } from '@/lib/auth';
import { Search, User } from 'lucide-react';

export default function TailorDashboardPage() {
    const [query, setQuery] = useState('');
    const [customers, setCustomers] = useState<Customer[]>([]);

    useEffect(() => {
        const results = searchCustomers(query);
        setCustomers(results);
    }, [query]);

    return (
        <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-100 via-background to-background dark:from-purple-950 dark:via-background dark:to-background p-8 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
            </div>

            <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex flex-col space-y-4 text-center md:text-left">
                    <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">Tailor Dashboard</h1>
                    <p className="text-muted-foreground text-lg max-w-2xl">
                        Manage your customers and track their orders efficiently.
                    </p>
                </div>

                <div className="relative group">
                    <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input
                        placeholder="Search customers by name, phone, or email..."
                        className="pl-12 h-14 text-lg bg-card/50 backdrop-blur-sm border-primary/10 focus:border-primary/50 shadow-lg transition-all duration-300 hover:shadow-primary/10"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {customers.map((customer, index) => (
                        <Link href={`/tailor/customer/${customer.id}`} key={customer.id} className="block h-full">
                            <Tooltip content={`View details for ${customer.name}`} className="bg-secondary text-secondary-foreground">
                                <div className="h-full animate-in fade-in zoom-in-95 duration-500" style={{ animationDelay: `${index * 100}ms` }}>
                                    <Card className="hover:bg-card/80 bg-card/40 backdrop-blur-md transition-all duration-300 cursor-pointer h-full border-l-4 border-l-primary hover:shadow-xl hover:-translate-y-2 border-t-0 border-r-0 border-b-0 group">
                                        <CardHeader className="flex flex-row items-center gap-4 pb-2">
                                            <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary/20 to-purple-400/20 flex items-center justify-center text-primary shadow-inner group-hover:scale-110 transition-transform duration-300">
                                                <User className="h-7 w-7" />
                                            </div>
                                            <div className="overflow-hidden">
                                                <CardTitle className="text-xl font-bold text-foreground/90 truncate">{customer.name}</CardTitle>
                                                <p className="text-sm text-muted-foreground truncate">{customer.phone}</p>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-sm space-y-3">
                                                <div className="flex justify-between items-center p-2.5 rounded-lg bg-muted/30 group-hover:bg-muted/50 transition-colors">
                                                    <span className="text-muted-foreground font-medium">Status</span>
                                                    <span className="font-bold text-primary bg-primary/10 px-3 py-1 rounded-full text-xs uppercase tracking-wide shadow-sm">{customer.status}</span>
                                                </div>
                                                <div className="flex justify-between items-center p-2">
                                                    <span className="text-muted-foreground">Due Date</span>
                                                    <span className="font-semibold text-foreground">{customer.expectedDeliveryDate}</span>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </Tooltip>
                        </Link>
                    ))}
                    {customers.length === 0 && (
                        <div className="col-span-full text-center py-20 text-muted-foreground bg-card/30 backdrop-blur-sm rounded-xl border border-dashed border-muted">
                            <div className="flex flex-col items-center gap-2">
                                <Search className="h-10 w-10 opacity-20" />
                                <p className="text-lg">No customers found matching "{query}"</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
