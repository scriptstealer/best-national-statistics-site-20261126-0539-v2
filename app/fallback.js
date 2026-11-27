// fallback.js — the built-in figures set for Indonesia in Motion.
// Used only when data.js cannot be loaded: the site still renders with
// real figures instead of an empty page. Kept deliberately small.

export const FALLBACK = {
  years: [2020, 2021, 2022, 2023, 2024],
  indicators: [
    {
      id: 'population', name: 'Total population', unit: 'million people',
      format: 'one', theme: 'people',
      source: 'BPS — Statistics Indonesia, 2024',
      blurb: 'The world’s fourth most populous country.',
      values: { 2020: 270.20, 2021: 272.68, 2022: 275.77, 2023: 278.69, 2024: 281.60 },
    },
    {
      id: 'gdp', name: 'Gross domestic product', unit: 'US$ billion',
      format: 'int', theme: 'economy',
      source: 'World Bank, 2024',
      blurb: 'The largest economy in Southeast Asia.',
      values: { 2020: 1059, 2021: 1186, 2022: 1319, 2023: 1371, 2024: 1402 },
    },
    {
      id: 'gdp-growth', name: 'Real GDP growth', unit: '% per year',
      format: 'two', theme: 'economy',
      source: 'BPS — Statistics Indonesia, 2024',
      blurb: 'Growth has held near 5% since the 2020 contraction.',
      values: { 2020: -2.07, 2021: 3.70, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
    },
    {
      id: 'unemployment', name: 'Open unemployment rate', unit: '% of labour force',
      format: 'two', theme: 'work', lowerIsBetter: true,
      source: 'BPS — Statistics Indonesia, 2024',
      blurb: 'Unemployment has fallen every year since 2020.',
      values: { 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.91 },
    },
    {
      id: 'poverty', name: 'Poverty rate', unit: '% of population',
      format: 'two', theme: 'work', lowerIsBetter: true,
      source: 'BPS — Statistics Indonesia, 2024',
      blurb: 'Poverty fell back below its pre-pandemic level in 2024.',
      values: { 2020: 10.19, 2021: 9.71, 2022: 9.57, 2023: 9.36, 2024: 9.03 },
    },
    {
      id: 'life-expectancy', name: 'Life expectancy at birth', unit: 'years',
      format: 'two', theme: 'life',
      source: 'BPS — Statistics Indonesia, 2024',
      blurb: 'Life expectancy has recovered past its pre-pandemic level.',
      values: { 2020: 71.50, 2021: 71.90, 2022: 73.00, 2023: 73.93, 2024: 74.10 },
    },
  ],
  acts: [
    {
      numeral: 'Act I', year: 2020, title: 'The shock',
      text: 'The pandemic year. The economy shrank for the first time in two decades and joblessness hit its peak of the period.',
      picks: ['gdp-growth', 'unemployment', 'poverty'],
    },
    {
      numeral: 'Act II', year: 2022, title: 'The rebound',
      text: 'Growth ran at 5.31% and unemployment kept falling as the economy reopened.',
      picks: ['gdp-growth', 'unemployment', 'poverty'],
    },
    {
      numeral: 'Act III', year: 2024, title: 'The new normal',
      text: 'By 2024 poverty sat below its pre-pandemic level and life expectancy had recovered past it.',
      picks: ['poverty', 'life-expectancy', 'gdp'],
    },
  ],
  sourcesNote:
    'Figures are compiled from public releases of BPS — Statistics Indonesia and the World Bank. ' +
    'Each indicator names its own source and year.',
};
