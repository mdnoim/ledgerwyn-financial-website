import type { Metadata } from "next";
import { DemoApp } from "@/components/demo/DemoApp";
import { demo } from "@/content/site";

export const metadata: Metadata = { title: demo.title, description: demo.description };

export default function DashboardPage() {
  return <DemoApp />;
}
