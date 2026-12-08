import styled from "@emotion/styled";
import { Mail, Phone, Calendar } from "lucide-react";
import { ROLE_LABELS } from "../users.constants";
import { RoleBadge, StatusBadge, IdText } from "./UsersTable";

const S = {
  ProfileHeaderCard: styled.div`
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 16px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 16px;
  `,
  ProfileIdentityGroup: styled.div`
    display: flex;
    align-items: center;
    gap: 16px;
  `,
  LargeAvatar: styled.div`
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--surface);
    border: 1.5px solid var(--accent);
    color: var(--accent);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    font-weight: 700;
    text-transform: uppercase;
    flex-shrink: 0;
  `,
  ProfileDetails: styled.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
  `,
  ProfileNameRow: styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  `,
  ProfileFullName: styled.h2`
    font-size: 16px;
    font-weight: 600;
    color: var(--text);
    margin: 0;
  `,
  ProfileMetaInfo: styled.div`
    font-size: 12px;
    color: var(--muted);
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;

    span {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
  `,
  ProfileBadgeGroup: styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
  `,
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
});

const formatDate = (dateString) => {
  if (!dateString) return "—";
  try {
    const d = new Date(dateString);
    return isNaN(d.getTime()) ? dateString : dateFormatter.format(d);
  } catch {
    return dateString;
  }
};

const getInitials = (name) => {
  if (!name) return "U";
  return name
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
};

export const UserProfileHeader = ({ user }) => {
  return (
    <S.ProfileHeaderCard>
      <S.ProfileIdentityGroup>
        <S.LargeAvatar>{getInitials(user?.name)}</S.LargeAvatar>
        <S.ProfileDetails>
          <S.ProfileNameRow>
            <S.ProfileFullName>
              {user?.name || "Unnamed User"}
            </S.ProfileFullName>
            <S.ProfileBadgeGroup>
              <RoleBadge className={user?.role}>
                {ROLE_LABELS[user?.role] || user?.role}
              </RoleBadge>
              <StatusBadge className={user?.isActive ? "active" : "suspended"}>
                {user?.isActive ? "Active" : "Suspended"}
              </StatusBadge>
            </S.ProfileBadgeGroup>
          </S.ProfileNameRow>

          <S.ProfileMetaInfo>
            <span>
              <Mail size={13} /> {user?.email || "No email"}
            </span>
            <span>
              <Phone size={13} /> {user?.phone || "No phone"}
            </span>
            <span>
              <Calendar size={13} /> Joined {formatDate(user?.createdAt)}
            </span>
          </S.ProfileMetaInfo>
        </S.ProfileDetails>
      </S.ProfileIdentityGroup>

      <IdText title="User ID">ID: {user?.id || user?._id}</IdText>
    </S.ProfileHeaderCard>
  );
};

export default UserProfileHeader;
