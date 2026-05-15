import Link from "next/link";
import { AuthForm } from "@/components/AuthForms";
import { Section } from "@/components/Section";
export default function LoginPage() { return <Section eyebrow="auth" title="Login Customer"><AuthForm mode="login" /><p className="mt-6 text-center">Belum punya akun? <Link className="text-[#d9a441]" href="/auth/register">Daftar</Link></p></Section>; }
