import type { Meta, StoryObj } from '@storybook/react';
import { CaseCard } from './component';

const meta = {
  title: 'Molecules/CaseCard',
  component: CaseCard,
  tags: ['autodocs'],
  args: {
    size: 'Small',
    price: '$7,500',
    title: 'Personal voice',
    problem:
      'They already think with AI. The publish draft reads like obvious slop, so they stall or quit.',
    whyNotDiy:
      'A one-off paste is thin context. Nobody owns a repo that holds cadence, boundaries, and canon.',
    whatTheyBuy:
      'A voice repo from their material, a first piece that sounds like them, and files they can edit.',
    proof:
      "We've run this loop. List price is the ask. Stranger closes at list are still untested.",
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
    price: '$12,000',
    title: 'Notes to a lasting site',
    problem:
      'Strong thinking lives in chats, a dense PDF, or an hour brain dump. It never becomes a site that still sounds like them.',
    whyNotDiy:
      'A template shop can ship pages. It does not stand up voice canon first, so the next edit drifts generic.',
    whatTheyBuy:
      'Voice repo plus a site or product stamp from that canon. They own the repo and the site.',
    proof: 'Live factory proof on a shipped site from the same shop.',
  },
};

export const Large: Story = {
  args: {
    size: 'Large',
    price: '$30,000',
    title: 'Brand that holds',
    problem:
      'Web, email, and sales copy sound like three different companies. Every new hire restarts telephone.',
    whyNotDiy:
      'A brand PDF does not keep an assistant or freelancer in canon. Polish is not a living repo.',
    whatTheyBuy:
      'Brand voice across touchpoints, cohorts, and messaging on top of the voice and site layers.',
    proof: 'Live factory proof on brand-shaped stand-ups. No invented stranger dollars.',
  },
};
