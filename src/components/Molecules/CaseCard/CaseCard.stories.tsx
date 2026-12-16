import type { Meta, StoryObj } from '@storybook/react';
import { CaseCard } from './component';

const meta = {
  title: 'Molecules/CaseCard',
  component: CaseCard,
  tags: ['autodocs'],
  args: {
    size: 'Small',
    title: 'Personal voice',
    problem:
      'They already think with AI. The publish draft reads like obvious slop, so they stall or quit.',
    whyNotDiy:
      'A one-off paste is thin context. Nobody owns a repo that holds cadence, boundaries, and what is allowed to leave.',
    whatTheyBuy:
      'A voice repo from their material, a first piece that sounds like them, and files they can edit.',
    proof:
      "We've run this loop on an anonymous third-party stand-up. Process only.",
  },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-md p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CaseCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Small: Story = {};

export const Medium: Story = {
  args: {
    size: 'Medium',
    title: 'Notes to a lasting site',
    problem:
      'Strong thinking lives in chats, a dense PDF, or an hour brain dump. It never becomes a site that still sounds like them.',
    whyNotDiy:
      "A template shop can ship pages. It doesn't stand up the repo first, so the next edit drifts generic.",
    whatTheyBuy:
      'Voice repo plus a site or product stamp from that canon. They own the repo and the site.',
    proof:
      'Shimmering Stars. Clock: deliverables getting faster on a live product.',
  },
};

export const Large: Story = {
  args: {
    size: 'Large',
    title: 'Brand that holds',
    problem:
      'Web, email, and sales copy sound like three different companies. Every new hire restarts telephone.',
    whyNotDiy:
      'A brand PDF does not keep an assistant or freelancer in canon. Polish is not a living repo.',
    whatTheyBuy:
      'Brand public persona across touchpoints, and design tokens into the theme when that shape fits.',
    proof: 'Anonymous brand-persona idea. Not shipped yet.',
  },
};
