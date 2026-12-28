import { NextResponse, type NextRequest } from "next/server";

// Explicit URL language is the only server input; no user-agent or cookie variant.
export function proxy(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-rd-portfolio-lang",request.nextUrl.searchParams.get("lang")==="en"?"en":"es");
  requestHeaders.set("x-rd-portfolio-path",request.nextUrl.pathname);
  return NextResponse.next({request:{headers:requestHeaders}});
}

// Never intercept APIs, assets, robots or sitemap.
export const config = {matcher:["/","/casos","/cambio","/tecnologia","/comunicacion-capacitacion","/recorrido","/proyectos","/cv","/capacitacion","/comunicacion","/creativo"]};
