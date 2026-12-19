import { ArrowUpRight, Plus, Search } from "lucide-react";
import { PageHeading } from "@/components/layout/page-heading";
import { Button } from "@/components/ui/button";
export default function Page() {
  return <><PageHeading eyebrow="Projects" title="All projects" description="Track active work, ownership and delivery progress." action={<Button><Plus className="size-4"/> New Projects</Button>}/>
    <div className="surface-card rounded-2xl p-6 sm:p-8"><div className="flex size-12 items-center justify-center rounded-2xl bg-accent"><Search className="size-5 text-muted-foreground"/></div><h2 className="mt-5 text-lg font-semibold">Projects workspace</h2><p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">This is sample content for the Projects page. Replace this section with your feature-specific components when you start building the actual application.</p><div className="mt-6 grid gap-3 sm:grid-cols-3">{[{label:"Total items",value:"128"},{label:"Updated this week",value:"24"},{label:"Needs attention",value:"6"}].map(item=><div key={item.label} className="rounded-xl border border-border/70 bg-muted/30 p-4"><p className="text-xs text-muted-foreground">{item.label}</p><p className="mt-2 text-2xl font-semibold">{item.value}</p></div>)}</div><Button variant="outline" className="mt-6">Explore Projects <ArrowUpRight className="size-4"/></Button></div>
  </>;
}
