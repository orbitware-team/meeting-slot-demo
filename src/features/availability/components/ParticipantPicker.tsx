import { useState } from 'react';
import { useUser } from '../../users/useUser';
import { useTranslations } from '../../../shared/i18n';

const MIN_PARTICIPANTS = 2;
const MAX_PARTICIPANTS = 4;

export function ParticipantPicker() {
  const { demoProfiles, guestProfile } = useUser();
  const t = useTranslations();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const allProfiles = [guestProfile, ...demoProfiles];

  const toggleParticipant = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((pid) => pid !== id);
      } else {
        if (prev.length >= MAX_PARTICIPANTS) {
          return prev; // Don't add if already at max
        }
        return [...prev, id];
      }
    });
  };

  const selectedCount = selectedIds.length;
  const errorMessage = selectedCount < MIN_PARTICIPANTS 
    ? t.user.minParticipants 
    : selectedCount > MAX_PARTICIPANTS 
    ? t.user.maxParticipants 
    : null;

  return (
    <div className="participant-picker">
      <div className="participant-picker__header">
        <span className="participant-picker__label">{t.user.selectParticipants}</span>
        <span className="participant-picker__count">
          {selectedCount} / {MAX_PARTICIPANTS}
        </span>
      </div>
      
      <div className="participant-picker__options">
        {allProfiles.map((profile) => {
          const isSelected = selectedIds.includes(profile.id);
          const displayName = profile.id === 'guest' ? t.user.guest : profile.name;
          
          return (
            <button
              key={profile.id}
              className={`participant-chip ${isSelected ? 'participant-chip--selected' : ''}`}
              onClick={() => toggleParticipant(profile.id)}
              disabled={!isSelected && selectedCount >= MAX_PARTICIPANTS}
              aria-pressed={isSelected}
              aria-label={`${displayName} - ${isSelected ? 'selected' : 'not selected'}`}
            >
              <span className="participant-chip__avatar">{profile.avatar}</span>
              <span className="participant-chip__name">{displayName}</span>
              {isSelected && (
                <span className="participant-chip__check">✓</span>
              )}
            </button>
          );
        })}
      </div>

      {errorMessage && (
        <div className="participant-picker__error">
          {errorMessage}
        </div>
      )}

      {selectedCount >= MIN_PARTICIPANTS && (
        <div className="participant-picker__selected">
          <span className="participant-picker__selected-label">{t.user.selectedParticipants}:</span>
          <div className="participant-picker__selected-list">
            {selectedIds.map((id) => {
              const profile = allProfiles.find((p) => p.id === id);
              if (!profile) return null;
              const displayName = profile.id === 'guest' ? t.user.guest : profile.name;
              return (
                <span key={id} className="participant-picker__selected-item">
                  {displayName}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
