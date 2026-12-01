"use client";

import { SlidersIcon, SearchIcon } from "@/components/icons";
import { JobLevel, JobModality, JobType } from "@/database/generated/enums";
import {
  JobFormFilterInputPayload,
  JobFormFilterOutputPayload,
  JobFormFilterSchema,
} from "@/lib/modules/job";
import {
  JOB_LEVEL_LABELS,
  JOB_MODALITY_LABELS,
  JOB_TYPE_LABELS,
} from "@/utils/mappers";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { Button } from "./Button";
import { RadioContainer } from "./RadioContainer/RadioContainer";
import { RadioGroup } from "./RadioContainer/RadioGroup";
import { useClickOutside } from "@/lib/hooks/useClickOutside";

export function SearchInput({ placeholder }: { placeholder: string }) {
  const searchRef = useRef<HTMLFormElement>(null);
  useClickOutside(searchRef, () => setIsFilterOpen(false));
  const { register, handleSubmit, reset } = useForm<
    JobFormFilterInputPayload,
    unknown,
    JobFormFilterOutputPayload
  >({
    resolver: zodResolver(JobFormFilterSchema),
    defaultValues: {
      level: undefined,
      type: undefined,
      modality: undefined,
    },
  });
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isRouterLoading, startRouterTransition] = useTransition();
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);
  const [resetKey, setResetKey] = useState<number>(0);
  const activeFilters = Array.from(searchParams.entries()).filter(
    ([key, value]) =>
      !["title", "jobId", "companyId", "skills"].includes(key) &&
      value.trim() !== "",
  );

  const handleSearchSubmit = (filter: JobFormFilterOutputPayload) => {
    const params = new URLSearchParams();

    Object.entries(filter).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((v) => params.append(key, String(v)));
      } else if (value) {
        params.set(key, value);
      }
    });

    setIsFilterOpen(false);
    startRouterTransition(() => router.replace(`?${params.toString()}`));
  };

  const handleClearFilters = () => {
    reset({
      level: undefined,
      type: undefined,
      modality: undefined,
    });

    setResetKey((prev) => prev + 1);
  };

  return (
    <form
      method="POST"
      onSubmit={handleSubmit(handleSearchSubmit)}
      className="relative mx-auto w-full max-w-lg"
      autoComplete="off"
      ref={searchRef}
    >
      {/* Search bar */}
      <div
        className={`flex max-w-full flex-row items-center justify-between gap-1 rounded-full px-1 py-1 text-background-100 ${
          isRouterLoading ? "bg-background-800" : "bg-background-700"
        }`}
      >
        <div className="flex min-w-0 w-full flex-row items-center gap-1">
          <button
            type="submit"
            disabled={isRouterLoading}
            aria-label="Pesquisar vagas"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center"
          >
            <SearchIcon size={24} aria-hidden="true" />
          </button>
          <input
            type="search"
            className="min-w-0 w-full text-background-100 placeholder:text-background-300 focus:outline-none"
            placeholder={placeholder}
            {...register("title")}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSubmit(handleSearchSubmit)();
              }
            }}
            disabled={isRouterLoading}
          />
        </div>

        <button
          type="button"
          className="relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center"
          onClick={() => setIsFilterOpen((prev) => !prev)}
          aria-controls="search-filter"
          aria-expanded={isFilterOpen}
          aria-label="Abrir filtro de pesquisa"
        >
          <SlidersIcon size={24} aria-hidden="true" />
          {activeFilters.length > 0 && (
            <span className="absolute bottom-1.5 right-1.5 size-3 rounded-full border-2 border-background-700 bg-accent-100"></span>
          )}
        </button>
      </div>

      {/* Filter panel */}
      {isFilterOpen && !isRouterLoading && (
        <RadioContainer id="search-filter" key={resetKey}>
          <RadioGroup
            legend="Modalidade"
            values={Object.values(JobModality)}
            labels={JOB_MODALITY_LABELS}
            registration={register("modality")}
          />

          <RadioGroup
            legend="Experiência necessária"
            values={Object.values(JobLevel)}
            labels={JOB_LEVEL_LABELS}
            registration={register("level")}
          />

          <RadioGroup
            legend="Tipo"
            values={Object.values(JobType)}
            labels={JOB_TYPE_LABELS}
            registration={register("type")}
          />

          <div className="flex flex-col gap-2 border-t border-background-500 pt-4">
            <Button text="Pesquisar" type="submit" />
            <Button
              text="limpar filtros"
              type="button"
              onClick={handleClearFilters}
              variant="ghost"
            />
          </div>
        </RadioContainer>
      )}
    </form>
  );
}
