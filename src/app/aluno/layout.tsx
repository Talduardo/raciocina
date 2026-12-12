import Guard from "@/components/Guard";
import Shell from "@/components/Shell";
export default function Layout({ children }: { children: React.ReactNode }) { return <Guard role="a"><Shell role="a">{children}</Shell></Guard>; }
