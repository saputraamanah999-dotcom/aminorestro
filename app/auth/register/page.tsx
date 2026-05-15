import Link from "next/link";
import { AuthForm } from "@/components/AuthForms";
import { Section } from "@/components/Section";
export default function RegisterPage() { return <Section eyebrow="auth" title="Register Customer"><AuthForm mode="register" /><p className="mt-6 text-center">Sudah punya akun? <Link className="text-[#d9a441]" href="/auth/login">Login</Link></p></Section>; }
