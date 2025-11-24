import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Scissors, User } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-100 via-background to-background dark:from-purple-950 dark:via-background dark:to-background relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl -z-10 animate-pulse delay-1000" />

      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm flex flex-col gap-12">
        <div className="text-center space-y-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h1 className="text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600 pb-2">
            Tailor & Stitch
          </h1>
          <p className="text-xl text-muted-foreground max-w-lg mx-auto">
            Experience the perfect fit with our premium tailoring service. Track your orders and manage measurements with ease.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl">
          <div className="group flex flex-col items-center gap-6 p-8 rounded-2xl border bg-card/50 backdrop-blur-sm text-card-foreground shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-primary/10 hover:border-primary/30">
            <div className="p-6 rounded-full bg-gradient-to-br from-primary/10 to-purple-500/10 text-primary group-hover:scale-110 transition-transform duration-500">
              <Scissors className="w-16 h-16" />
            </div>
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold">Tailor Login</h2>
              <p className="text-muted-foreground">
                Manage customers, measurements, and orders efficiently.
              </p>
            </div>
            <Link href="/tailor/login" className="w-full mt-4">
              <Button className="w-full text-lg h-12 bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 shadow-md hover:shadow-lg transition-all duration-300" size="lg">
                Login as Tailor
              </Button>
            </Link>
          </div>

          <div className="group flex flex-col items-center gap-6 p-8 rounded-2xl border bg-card/50 backdrop-blur-sm text-card-foreground shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-primary/10 hover:border-primary/30">
            <div className="p-6 rounded-full bg-gradient-to-br from-primary/10 to-blue-500/10 text-primary group-hover:scale-110 transition-transform duration-500">
              <User className="w-16 h-16" />
            </div>
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold">User Login</h2>
              <p className="text-muted-foreground">
                Check your order status and view your measurements.
              </p>
            </div>
            <Link href="/user/login" className="w-full mt-4">
              <Button className="w-full text-lg h-12 border-2 hover:bg-primary/5 transition-all duration-300" variant="outline" size="lg">
                Login as User
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
