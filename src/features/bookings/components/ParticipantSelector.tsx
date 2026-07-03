import type { DemoProfile } from '../../users/user.types';
import { useTranslations } from '../../../shared/i18n';

interface ParticipantSelectorProps {
  availableProfiles: DemoProfile[];
  selectedParticipantIds: string[];
  onSelectionChange: (selectedIds: string[]) => void;
}

export function ParticipantSelector({
  availableProfiles,
  selectedParticipantIds,
  onSelectionChange,
}: ParticipantSelectorProps) {
  const t = useTranslations();

  const handleToggle = (profileId: string) => {
    if (selectedParticipantIds.includes(profileId)) {
      // Remove if already selected (but keep at least one)
      if (selectedParticipantIds.length > 1) {
        onSelectionChange(selectedParticipantIds.filter((id) => id !== profileId));
      }
    } else {
      // Add if not selected
      onSelectionChange([...selectedParticipantIds, profileId]);
    }
  };

  return (
    <div className="participant-selector">
      <h4 className="participant-selector__title">{t.selectParticipants}</h4>
      <p className="participant-selector__subtitle">{t.selectParticipantsSubtitle}</p>
      <div className="participant-selector__list">
        {availableProfiles.map((profile) => {
          const isSelected = selectedParticipantIds.includes(profile.id);
          return (
            <label
              key={profile.id}
              className={`participant-option ${isSelected ? 'participant-option--selected' : ''}`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => handleToggle(profile.id)}
                className="participant-option__checkbox"
                aria-label={`Select ${profile.name}`}
              />
              <span className="participant-option__avatar">{profile.avatar}</span>
              <span className="participant-option__name">{profile.name}</span>
            </label>
          );
        })}
      </div>
      <div className="participant-selector__summary">
        {selectedParticipantIds.length} {t.participantSelected}
      </div>
    </div>
  );
}
