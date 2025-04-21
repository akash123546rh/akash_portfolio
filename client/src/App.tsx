import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { useEffect } from "react";

// Simple diagnostic component
function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-900">
      <h1 className="text-3xl md:text-5xl font-bold mb-8 text-primary">Akash's Portfolio</h1>
      
      <div className="w-full max-w-2xl bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-medium mb-4">Portfolio Sections</h2>
        <div className="grid gap-4">
          <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-md">
            <h3 className="font-semibold">About Me</h3>
            <p className="text-slate-600 dark:text-slate-400 mt-2">
              Software engineer with expertise in full-stack development
            </p>
          </div>
          
          <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-md">
            <h3 className="font-semibold">Skills</h3>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-2 py-1 bg-primary/10 text-primary rounded-md text-sm">React</span>
              <span className="px-2 py-1 bg-primary/10 text-primary rounded-md text-sm">Node.js</span>
              <span className="px-2 py-1 bg-primary/10 text-primary rounded-md text-sm">TypeScript</span>
            </div>
          </div>
          
          <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-md">
            <h3 className="font-semibold">Education</h3>
            <p className="text-slate-600 dark:text-slate-400 mt-2">
              CS Degree from Stanford University
            </p>
          </div>
          
          <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-md">
            <h3 className="font-semibold">Contact</h3>
            <p className="text-slate-600 dark:text-slate-400 mt-2">
              email@example.com
            </p>
          </div>
        </div>
      </div>
      
      <p className="mt-8 text-sm text-slate-500">
        Simple portfolio page - 3D components have been temporarily disabled
      </p>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
