"use client";
import { useEffect } from "react";

export default function ConsoleNote() {
  useEffect(() => {
    console.log(
      "%c▶ The Vivek Interface%c\nYou opened DevTools. We would get along.\nThe rest of the interface is still being built.",
      "font: 700 16px sans-serif; color: #f44b44; background: #ffffff; padding: 4px 8px;",
      "font: 12px monospace; color: inherit;"
    );
  }, []);
  return null;
}
