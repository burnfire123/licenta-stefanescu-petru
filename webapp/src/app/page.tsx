"use client";
import { useContext } from "react";
import { AuthContext } from "./state/AuthContext";
import { redirect } from "next/navigation";

export default function Home() {
  const authContext = useContext(AuthContext);
  if (!authContext) {
    return redirect("/login");
  }
  return <></>;
}
