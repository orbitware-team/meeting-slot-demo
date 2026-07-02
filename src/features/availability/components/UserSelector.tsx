import { useUser } from '../../users/useUser';
import { useTranslations } from '../../../shared/i18n/useTranslations';

export function UserSelector() {
  const { currentUser, setCurrentUser, demoProfiles, guestProfile } = useUser();
  const t = useTranslations();

  return (
    <div className="user-selector">
      <span className="user-selector__label">{t.userSelector.viewingAs}</span>
      <div className="user-selector__options">
        <ProfileButton
          profile={guestProfile}
          isActive={currentUser.id === guestProfile.id}
          onClick={() => setCurrentUser(guestProfile)}
          guestName={t.userSelector.guest}
        />
        {demoProfiles.map((p) => (
          <ProfileButton
            key={p.id}
            profile={p}
            isActive={currentUser.id === p.id}
            onClick={() => setCurrentUser(p)}
            guestName={t.userSelector.guest}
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
  guestName: string;
}

function ProfileButton({ profile, isActive, onClick, guestName }: ProfileButtonProps) {
  const displayName = profile.id === 'guest' ? guestName : profile.name;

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
