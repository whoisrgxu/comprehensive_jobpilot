import React from 'react';
import { Button } from '../ui/Button';

interface ResultActionsProps {
  onSave: () => void;
  onRegenerate: () => void;
  onDownload: () => void;
  isDownloading?: boolean;
  downloadDisabled?: boolean;
}

export function ResultActions({
  onSave,
  onRegenerate,
  onDownload,
  isDownloading = false,
  downloadDisabled = false,
}: ResultActionsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="secondary" size="sm" onClick={onSave}>
        Save to workspace
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={onDownload}
        disabled={isDownloading || downloadDisabled}
      >
        {isDownloading ? 'Preparing...' : 'Download resume docx'}
      </Button>
      <Button variant="ghost" size="sm" onClick={onRegenerate}>
        Regenerate
      </Button>
    </div>
  );
}
