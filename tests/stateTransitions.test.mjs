import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

describe('ZManage-Web State Machine & API Client Alignment', () => {
  it('exposes checkoutAsset, checkinAsset, updateAllocationStatus, and updateShiftAttendance on api client', () => {
    const apiSource = fs.readFileSync(path.join(root, 'src/lib/api.ts'), 'utf8');
    assert.match(apiSource, /checkoutAsset\s*\(/);
    assert.match(apiSource, /checkinAsset\s*\(/);
    assert.match(apiSource, /updateAllocationStatus\s*\(/);
    assert.match(apiSource, /updateShiftAttendance\s*\(/);
  });

  it('routes InventoryView checkout/return through dedicated endpoints and ScheduleView through updateAllocationStatus', () => {
    const invSource = fs.readFileSync(path.join(root, 'src/components/views/InventoryView.tsx'), 'utf8');
    assert.match(invSource, /api\.checkoutAsset\(/);
    assert.match(invSource, /api\.checkinAsset\(/);

    const schedSource = fs.readFileSync(path.join(root, 'src/components/views/ScheduleView.tsx'), 'utf8');
    assert.match(schedSource, /api\.updateAllocationStatus\(/);
  });
});
