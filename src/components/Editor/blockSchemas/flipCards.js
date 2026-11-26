/** Editing schema for the `flip_cards` block (interactive 3D reveal cards). */
const flipCards = {
  type: 'flip_cards',
  label: 'Flipping Card',
  blurb: 'Interactive 3D cards visitors tap to flip. Great for Two Truths and a Lie, Fun Facts, Q&A, or Behind-the-Scenes reveals.',
  groups: [
    {
      id: 'layout',
      title: 'Layout',
      fields: [
        {
          key: 'columns',
          type: 'choice',
          label: 'Columns',
          fallback: 3,
          options: [
            { value: 2, label: '2 columns' },
            { value: 3, label: '3 columns' },
          ],
        },
        {
          key: 'aspectRatio',
          type: 'choice',
          label: 'Card shape',
          fallback: 'landscape',
          options: [
            { value: 'landscape', label: 'Landscape' },
            { value: 'square', label: 'Square' },
            { value: 'portrait', label: 'Portrait' },
          ],
        },
        {
          key: 'showProgress',
          type: 'toggle',
          label: 'Show revealed counter and flip-all button',
          fallback: true,
        },
      ],
    },
    {
      id: 'items',
      title: 'Cards',
      repeatable: {
        key: 'items',
        itemLabel: 'Card',
        titleKey: 'frontLabel',
        max: 12,
        emptyHint: 'No flip cards yet. Add your first prompt and hidden reveal.',
        defaultItem: {
          frontLabel: 'Fun Fact',
          frontText: '',
          frontHint: 'Tap to reveal',
          frontIcon: 'HelpCircle',
          frontImage: '',
          backBadge: 'Answer',
          backText: '',
          backImage: '',
        },
        exampleItem: {
          frontLabel: 'Statement #1',
          frontText: 'I once built a full web app during a 9-hour train ride.',
          frontHint: 'Truth or lie?',
          frontIcon: 'Sparkles',
          frontImage: '',
          backBadge: 'Truth',
          backText: 'It actually worked on sketchy mobile tethering and still gets visitors today.',
          backImage: '',
        },
        fields: [
          { key: 'frontLabel', type: 'text', label: 'Front eyebrow label', placeholder: 'Fun Fact #1 or Statement #1', max: 36 },
          { key: 'frontText', type: 'textarea', label: 'Front prompt or question', placeholder: 'What visitors see before flipping', required: true, max: 160, rows: 2 },
          { key: 'frontHint', type: 'text', label: 'Flip hint', placeholder: 'Tap to reveal', max: 32 },
          { key: 'frontIcon', type: 'icon', label: 'Front icon' },
          { key: 'frontImage', type: 'image', label: 'Front backdrop photo (optional)', cropRatio: '4:3' },
          { key: 'backBadge', type: 'text', label: 'Back badge', placeholder: 'Truth, Lie, Secret, Plot Twist', max: 28 },
          { key: 'backText', type: 'textarea', label: 'Back reveal text', placeholder: 'The hidden answer or story', required: true, max: 220, rows: 3 },
          { key: 'backImage', type: 'image', label: 'Back backdrop photo (optional)', cropRatio: '4:3' },
        ],
      },
    },
  ],
};

export default flipCards;
