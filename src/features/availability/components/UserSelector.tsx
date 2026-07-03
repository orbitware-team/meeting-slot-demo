import { useUser } from '../../users/useUser';
import { useTranslations } from '../../../shared/i18n';

export function UserSelector() {
  const { currentUser, setCurrentUser, demoProfiles, guestProfile } = useUser();
  const t = useTranslations();

  // Get display name - use translation for guest
  const getDisplayName = (profile: { id: string; name: string }) => {
    if (profile.id === 'guest') {
      return t.guestName;
    }
    return profile.name;
  };

  return (
    <div className="user-selector">
      <span className="user-selector__label">{t.viewingAs}</span>
      <div className="user-selector__options">
        <ProfileButton
          profile={guestProfile}
          isActive={currentUser.id === guestProfile.id}
          onClick={() => setCurrentUser(guestProfile)}
          displayName={getDisplayName(guestProfile)}
        />
        {demoProfiles.map((p) => (
          <ProfileButton
            key={p.id}
            profile={p}
            isActive={currentUser.id === p.id}
            onClick={() => setCurrentUser(p)}
            displayName={getDisplayName(p)}
          />
        ))}
      </div>
    </div>
  );
}

interface ProfileButtonProps {
  profile: { id: string; name: string; avatar: string };
  isActive: boolean;
  onClick: () => void;
  displayName: string;
}

function ProfileButton({ profile, isActive, onClick, displayName }: ProfileButtonProps) {
  return (
    <button
      className={`profile-btn ${isActive ? 'profile-btn--active' : ''}`}
      onClick={onClick}
      aria-pressed={isActive}
    >
      <span className="profile-btn__avatar">{profile.avatar}</span>
      <span className="profile-btn__name">{displayName}</span>
    </button>
  );
}
