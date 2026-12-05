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
          <div className="p-4 pt-2 md:p-8 md:pt-4 bg-background-1000 lg:rounded-tr-4xl lg:rounded-br-4xl">
            <Navbar onlyBrand />
            <main>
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
            className="relative hidden w-full overflow-hidden bg-background-900 text-center lg:flex"
          >
            {/* Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle,var(--color-background-700)_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"></div>

            <div className="relative mx-auto flex max-w-md flex-1 flex-col">
              <div className="flex flex-1 flex-col mt-4 items-center">
                <Image
                  src="/images/register-illustration.svg"
                  alt=""
                  width={500}
                  height={500}
                  loading="lazy"
                  className="relative z-10 h-full w-full object-contain"
                />

                <h2 className="text-3xl font-semibold tracking-tight">
                  Sua próxima oportunidade começa aqui
                </h2>
                <p className="mt-3 max-w-sm text-background-300">
                  Crie sua conta, descubra vagas de tecnologia e acompanhe cada
                  etapa do processo seletivo.
                </p>
              </div>

              <a
                href="https://storyset.com/job"
                className="mt-10 mb-4 text-[12px] text-background-400 hover:text-background-300"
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
