import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "ticketing-system",
  isDev: true, // force local dev mode so it talks to the local Inngest Dev Server, not Inngest Cloud
  baseUrl: "http://127.0.0.1:8288", // use IPv4 explicitly - "localhost" can fail to resolve to the dev server on some Windows setups
});