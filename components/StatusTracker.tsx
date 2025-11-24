'use client';

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { OrderStatus } from "@/lib/data";
import { Tooltip } from "@/components/ui/Tooltip";
import { motion } from "framer-motion";

const stages: OrderStatus[] = ['Cutting', 'Stitching', 'Ironing', 'Packed'];

interface StatusTrackerProps {
    currentStatus: OrderStatus;
}

export function StatusTracker({ currentStatus }: StatusTrackerProps) {
    const currentIndex = stages.indexOf(currentStatus);

    return (
        <div className="w-full py-10 px-4">
            <div className="relative flex items-center justify-between w-full">
                {/* Background Line */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-2 bg-muted/50 -z-20 rounded-full" />

                {/* Active Progress Line */}
                <motion.div
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-2 bg-gradient-to-r from-primary via-purple-500 to-pink-500 -z-10 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${(currentIndex / (stages.length - 1)) * 100}%` }}
                    transition={{ duration: 0.8, ease: "easeInOut", delay: 0.2 }}
                />

                {stages.map((stage, index) => {
                    const isCompleted = index <= currentIndex;
                    const isCurrent = index === currentIndex;

                    return (
                        <div key={stage} className="relative flex flex-col items-center group">
                            <Tooltip content={`Status: ${stage} `}>
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{
                                        scale: isCompleted ? 1 : 0.9,
                                        opacity: 1,
                                        borderColor: isCompleted ? "var(--primary)" : "var(--muted-foreground)"
                                    }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className={cn(
                                        "w-12 h-12 rounded-full flex items-center justify-center border-4 transition-colors duration-300 shadow-lg z-10 cursor-default bg-background",
                                        isCompleted
                                            ? "border-primary text-primary-foreground shadow-primary/40"
                                            : "border-muted text-muted-foreground/50"
                                    )}
                                >
                                    {isCompleted ? (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 + (index * 0.1) }}
                                            className="w-full h-full rounded-full bg-primary flex items-center justify-center"
                                        >
                                            <Check className="w-6 h-6 text-primary-foreground stroke-[3]" />
                                        </motion.div>
                                    ) : (
                                        <div className="w-3 h-3 rounded-full bg-muted-foreground/20" />
                                    )}
                                </motion.div>
                            </Tooltip>

                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + (index * 0.1) }}
                                className="absolute -bottom-10 flex flex-col items-center"
                            >
                                <span
                                    className={cn(
                                        "text-xs font-bold tracking-wide uppercase transition-colors duration-300 whitespace-nowrap",
                                        isCurrent ? "text-primary" : "text-muted-foreground"
                                    )}
                                >
                                    {stage}
                                </span>
                                {isCurrent && (
                                    <motion.span
                                        layoutId="active-dot"
                                        className="w-1.5 h-1.5 rounded-full bg-primary mt-1"
                                        transition={{ duration: 0.3 }}
                                    />
                                )}
                            </motion.div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
