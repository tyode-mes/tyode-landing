import type { Metadata } from "next";
import Andon from "./Andon";

export const metadata: Metadata = {
  title: "Tyode Demo - Digital ANDON",
  description: "Try Tyode's Digital ANDON on sample data: press a button on a machine's panel, watch its tile turn red, then acknowledge the call and restart the machine.",
  alternates: { canonical: "/demo/andon" },
};

export default function AndonPage() {
  return <Andon />;
}
