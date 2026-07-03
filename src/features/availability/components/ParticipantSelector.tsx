import { useTranslations } from '../../../shared/i18n/useTranslations';
import type { DemoProfile } from '../../users/user.types';

interface ParticipantSelectorProps {
  availableProfiles: DemoProfile[];
  selectedParticipantIds: string[];
  onSelectionChange: (participantIds: string[]) => void;
  maxParticipants?: number;
}

export function ParticipantSelector({
  availableProfiles,
  selectedParticipantIds,
  onSelectionChange,
  maxParticipants = 4,
}: ParticipantSelectorProps) {
  const t = useTranslations();

  const handleToggle = (profileId: string) => {
    const isSelected = selectedParticipantIds.includes(profileId);
    
    if (isSelected) {
      // Deselect - but ensure at least 1 participant remains
      if (selectedParticipantIds.length > 1) {
        onSelectionChange(selectedParticipantIds.filter(id => id !== profileId));
      }
    } else {
      // Select - but respect max participants limit
      if (selectedParticipantIds.length < maxParticipants) {
        onSelectionChange([...selectedParticipantIds, profileId]);
      }
    }
  };

  const selectedCount = selectedParticipantIds.length;
  const isMaxReached = selectedCount >= maxParticipants;

  return (
    <div className="participant-selector">
      <div className="participant-selector__header">
        <span className="participant-selector__label">
          {t.participants.selectParticipants}:
        </span>
        <span className="participant-selector__count">
          {t.participants.selected(selectedCount)}
        </span>
      </div>
      
      <div className="participant-selector__options">
        {availableProfiles.map((profile) => {
          const isSelected = selectedParticipantIds.includes(profile.id);
          const isDisabled = !isSelected && isMaxReached;
          const isLastSelected = isSelected && selectedCount === 1;

          return (
            <label
              key={profile.id}
              className={`participant-option ${isSelected ? 'participant-option--selected' : ''} ${isDisabled ? 'participant-option--disabled' : ''}`}
              title={isDisabled ? t.participants.maxReached : isLastSelected ? t.participants.minRequired : ''}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => handleToggle(profile.id)}
                disabled={isDisabled || isLastSelected}
                className="participant-option__checkbox"
                aria-label={`${isSelected ? 'Deselect' : 'Select'} ${profile.name}`}
              />
              <span className="participant-option__avatar">{profile.avatar}</span>
              <span className="participant-option__name">{profile.name}</span>
            </label>
          );
        })}
      </div>

      {isMaxReached && (
        <div className="participant-selector__message" role="status">
          {t.participants.maxReached}
        </div>
      )}
    </div>
  );
}
