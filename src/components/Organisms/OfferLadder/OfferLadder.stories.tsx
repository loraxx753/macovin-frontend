import type { Meta, StoryObj } from '@storybook/react';
import { OfferLadder } from './component';
import { EngineeringTrack } from '@/components/Organisms/EngineeringTrack';

const meta = {
  title: 'Organisms/OfferLadder',
  component: OfferLadder,
  tags: ['autodocs'],
} satisfies Meta<typeof OfferLadder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const StudioOnly: Story = {};

export const WithEngineeringTrack: Story = {
  args: {
    engineeringSlot: <EngineeringTrack />,
  },
};
