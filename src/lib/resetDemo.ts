import { useCampaignStore } from '@/store/campaignStore';
import { useOrderStore } from '@/store/orderStore';
import { useCreativeStore } from '@/store/creativeStore';
import { useAuditStore } from '@/store/auditStore';

export function resetDemo() {
  useCampaignStore.getState().reset();
  useOrderStore.getState().reset();
  useCreativeStore.getState().reset();
  useAuditStore.getState().clearEvents();
}
