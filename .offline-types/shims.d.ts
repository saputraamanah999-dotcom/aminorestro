declare namespace React {
  type ReactNode = unknown;
}

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
  interface ElementChildrenAttribute { children: {}; }
  interface IntrinsicAttributes { key?: any; }
}

declare const process: {
  env: Record<string, string | undefined>;
};

declare const navigator: any;
declare const location: any;
declare function confirm(message?: string): boolean;
declare function fetch(input: any, init?: any): Promise<any>;
declare class URL {
  constructor(url: string, base?: string);
}

declare module "react" {
  export type ReactNode = unknown;
  export function useEffect(effect: () => void | (() => void), deps?: unknown[]): void;
  export function useState<T>(initial: T): [T, (value: T) => void];
}

declare module "next" {
  export interface Metadata { title?: string; description?: string; [key: string]: unknown }
  export interface NextConfig { [key: string]: unknown }
}

declare module "next/link" {
  const Link: any;
  export default Link;
}

declare module "next/image" {
  const Image: any;
  export default Image;
}

declare module "next/navigation" {
  export function redirect(path: string): never;
  export function notFound(): never;
  export function useRouter(): { push(path: string): void; refresh(): void };
}

declare module "next/headers" {
  export function cookies(): Promise<{ getAll(): any[]; set(name: string, value: string, options?: any): void }>;
}

declare module "next/server" {
  export class NextResponse {
    static json(body: unknown, init?: { status?: number }): any;
  }
}

declare module "@supabase/ssr" {
  export function createBrowserClient(url: string, key: string): any;
  export function createServerClient(url: string, key: string, options: any): any;
}

declare module "@supabase/supabase-js" {
  export function createClient(url: string, key: string, options?: any): any;
}

declare module "zustand" {
  export function create<T>(initializer: (set: (updater: Partial<T> | ((state: T) => Partial<T>)) => void, get: () => T) => T): any;
}

declare module "react-hook-form" {
  export function useForm<T>(options?: unknown): any;
}

declare module "zod" {
  export const z: any;
  export namespace z { type infer<T> = any; }
}

declare module "@hookform/resolvers/zod" {
  export function zodResolver(schema: unknown): unknown;
}

declare module "sonner" {
  export const toast: { success(message: string): void; error(message: string): void };
  export const Toaster: any;
}

declare module "lucide-react" {
  export const Coffee: any;
  export const MapPin: any;
  export const Sparkles: any;
  export const ShoppingCart: any;
  export const Minus: any;
  export const Plus: any;
  export const Trash2: any;
  export const Mail: any;
  export const Phone: any;
}

declare module "clsx" {
  export type ClassValue = unknown;
  export function clsx(...inputs: unknown[]): string;
}

declare module "tailwind-merge" {
  export function twMerge(...inputs: string[]): string;
}

declare module "*.css" { const content: Record<string, string>; export default content; }
