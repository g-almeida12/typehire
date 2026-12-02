import { Navbar } from "@/components/ui/Navbar";
import { Metadata } from "next";
import { RegisterForm } from "@/components/(auth)/RegisterForm";
import { authServer } from "@/lib/better-auth/auth-server";
import { APP_URLS } from "@/utils/constants";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import Image from "next/image";

export default async function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <AuthGate>
        <div className="bg-background-1000 min-h-dvh max-w-lg mx-auto lg:max-w-none lg:mx-0 lg:grid lg:grid-cols-[minmax(450px,1fr)_2fr] lg:bg-background-900">
          {/* Form */}
          <div className="bg-background-1000 lg:rounded-tr-4xl lg:rounded-br-4xl">
            <Navbar onlyBrand />
            <main className="p-4 md:p-8">
              <h1 className="mt-8 text-2xl font-medium text-left lg:mt-4">
                Crie sua conta
              </h1>
              <p className="text-sm/tight text-background-300 text-left">
                Preencha seus dados pessoais necessários e registre suas
                informações básicas.
              </p>

              <RegisterForm />
            </main>
          </div>

          {/* Image */}
          <aside
            aria-hidden
            className="hidden w-full bg-background-900 text-center lg:flex"
          >
            <div className="max-w-md mx-auto flex flex-1 flex-col items-center">
              <div className="flex-1 mt-4">
                <Image
                  src="/images/register-illustration.svg"
                  alt=""
                  width={500}
                  height={500}
                  loading="lazy"
                />

                <h2 className="mt-8 text-2xl font-medium">
                  Sua próxima oportunidade começa aqui
                </h2>
                <p className="mt-2 text-background-300">
                  Crie sua conta, descubra vagas de tecnologia e acompanhe cada etapa do processo seletivo.
                </p>
              </div>

              <a
                href="https://storyset.com/job"
                className="mt-10 mb-4 text-[12px] text-background-300 text-center"
              >
                Job illustrations by Storyset
              </a>
            </div>
          </aside>
        </div>
      </AuthGate>
    </Suspense>
  );
}

async function AuthGate({ children }: { children: React.ReactNode }) {
  const session = await authServer.api.getSession({
    headers: await headers(),
  });
  if (session?.user) redirect(APP_URLS.JOBS);

  return children;
}

export const metadata: Metadata = {
  title: "TypeHire | Registrar uma nova conta",
  description:
    "Crie uma conta no Typehire e comece a buscar seu novo emprego em questão de segundos.",
};
