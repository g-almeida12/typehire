import { Metadata } from "next";
import { Navbar } from "@/components/ui/Navbar";
import { LoginForm } from "@/components/(auth)/LoginForm";
import { authServer } from "@/lib/better-auth/auth-server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { APP_URLS } from "@/utils/constants";
import { Suspense } from "react";
import Image from "next/image";

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <AuthGate>
        <div className="bg-background-1000 min-h-dvh max-w-lg mx-auto lg:max-w-none lg:mx-0 lg:grid lg:grid-cols-[minmax(450px,1fr)_2fr] lg:bg-background-900">
          {/* Form */}
          <div className="p-4 pt-2 md:p-8 md:pt-4 bg-background-1000 lg:rounded-tr-4xl lg:rounded-br-4xl">
            <Navbar onlyBrand />
            <main>
              <h1 className="mt-8 text-2xl font-medium text-left lg:mt-4">
                Bem-vindo de volta
              </h1>
              <p className="text-sm/tight text-background-300 text-left">
                Faça login e continue a procurar pela sua próxima vaga.
              </p>

              <LoginForm />
            </main>
          </div>

          {/* Image */}
          <aside
            aria-hidden
            inert
            className="relative hidden w-full overflow-hidden bg-background-900 text-center lg:flex"
          >
            {/* Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle,var(--color-background-700)_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"></div>

            <div className="relative mx-auto flex max-w-md flex-1 flex-col items-center">
              <div className="flex flex-1 flex-col items-center">
                  <Image
                    src="/images/login-illustration.svg"
                    alt=""
                    width={500}
                    height={500}
                    loading="lazy"
                    className="relative z-10 h-full w-full object-contain"
                  />

                <h2 className="text-3xl font-semibold tracking-tight">
                  Acompanhe cada candidatura em um só lugar
                </h2>
                <p className="mt-3 max-w-sm text-background-300">
                  Encontre vagas de tecnologia e veja o status de cada processo
                  seletivo.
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
  title: "TypeHire | Entrar na sua Conta",
  description:
    "Acesse sua conta para acompanhar o status das suas candidaturas em vagas de tecnologia.",
};
