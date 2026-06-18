import { useUser } from '../../users/useUser';

export function UserSelector() {
  const { currentUser, setCurrentUser, demoProfiles, guestProfile } = useUser();

  return (
    <div className="user-selector">
      <span className="user-selector__label">Viewing as:</span>
      <div className="user-selector__options">
        <ProfileButton
          profile={guestProfile}
          isActive={currentUser.id === guestProfile.id}
          onClick={() => setCurrentUser(guestProfile)}
        />
        {demoProfiles.map((p) => (
          <ProfileButton
            key={p.id}
            profile={p}
            isActive={currentUser.id === p.id}
            onClick={() => setCurrentUser(p)}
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
}

function ProfileButton({ profile, isActive, onClick }: ProfileButtonProps) {
  return (
    <button
      className={`profile-btn ${isActive ? 'profile-btn--active' : ''}`}
      onClick={onClick}
      aria-pressed={isActive}
    >
      <span className="profile-btn__avatar">{profile.avatar}</span>
      <span className="profile-btn__name">{profile.name}</span>
    </button>
  );
}
