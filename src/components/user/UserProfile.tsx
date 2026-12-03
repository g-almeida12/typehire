import { UserPublicResponsePayload } from "@/lib/modules/user";
import Link from "next/link";
import { ArrowUpRightIcon, EditIcon } from "../icons";
import { APP_URLS } from "@/utils/constants";

interface UserProfileProps {
  user: Pick<UserPublicResponsePayload, "name" | "email" | "id">;
  type: "readonly" | "edit" | "link" | "list";
  isCurrentUserProfile?: boolean;
  navigateTo?: string;
}

export function UserProfile({
  user,
  type,
  isCurrentUserProfile = false,
  navigateTo = undefined,
}: UserProfileProps) {
  const userAvatar =
    user.name.split(" ").length >= 2
      ? user.name.split(" ")[0][0] + user.name.split(" ")[1][0]
      : user.name.split(" ")[0][0] + user.name.split(" ")[0][1];

  return (
    <div
      className={`min-w-0 flex flex-row gap-4 ${type === "list" ? "items-center" : "items-start"}`}
    >
      <div className="min-w-0 flex flex-1 flex-row gap-2">
        {/* Profile avatar */}
        <div
          className={`shrink-0 flex justify-center items-center rounded-full bg-accent-600 ${type === "list" ? "size-10" : "size-12.5"}`}
          aria-hidden
        >
          <span className="text-xl/[20px] font-semibold text-accent-100">
            {userAvatar}
          </span>
        </div>

        {/* User name and email */}
        <div className={`min-w-0 shrink flex flex-col gap-0`}>
          <p
            className={`font-medium truncate text-bg-1000 ${type === "list" ? "text-base" : "text-lg"}`}
          >
            {user.name} {isCurrentUserProfile && "(Você)"}
          </p>
          <p
            className={`-mt-px text-sm italic truncate ${type === "list" ? "font-normal text-back" : ""}`}
          >
            {user.email}
          </p>
        </div>
      </div>

      {/* Action buttons */}
      {type === "edit" ? (
        <Link
          href={APP_URLS.PROFILE_UPDATE}
          className="shrink-0 mt-1"
          aria-label="Editar informações do perfil"
        >
          <EditIcon
            size={20}
            className="shrink-0 text-background-300"
            aria-hidden="true"
          />
        </Link>
      ) : (
        type === "link" && (
          <Link
            href={navigateTo ?? APP_URLS.USER(user.id)}
            className="shrink-0 mt-1"
            aria-label="Ver informações do usuário"
          >
            <ArrowUpRightIcon
              size={24}
              className="shrink-0 text-background-300"
              aria-hidden="true"
            />
          </Link>
        )
      )}
    </div>
  );
}
