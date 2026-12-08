import type { Meta, StoryObj } from '@storybook/react';
import { ProblemSection } from './component';

const meta = {
  title: 'Organisms/ProblemSection',
  component: ProblemSection,
  tags: ['autodocs'],
} satisfies Meta<typeof ProblemSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
