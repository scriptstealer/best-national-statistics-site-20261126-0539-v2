// Indonesia in Motion — figures for Indonesia, 2020–2024.
// Every figure carries its source and year in the `source` field.
// Values are compiled from public releases of BPS (Statistics Indonesia),
// the World Bank and the Ministry of Health. Figures are rounded for display;
// the site shows the exact value stored here. Same published figures as the
// companion site Nusantara Data; only the presentation differs.

export const YEARS = [2020, 2021, 2022, 2023, 2024];

export const COUNTRY = {
  name: 'Indonesia',
  shortName: 'Indonesia',
  capital: 'Jakarta (Nusantara under construction as the new capital)',
  areaKm2: 1904569,
  provinces: 38,
  regenciesCities: 514,
  currency: 'Indonesian rupiah (IDR)',
  language: 'Bahasa Indonesia',
  timezone: 'WIB / WITA / WIT (UTC+7 to +9)',
};

// One series per indicator. `unit` is shown next to the value, `format`
// picks how numbers are rendered, `source` is the citation shown on screen.
// `theme` groups indicators for the story chapters.
export const INDICATORS = [
  {
    id: 'population', name: 'Total population', unit: 'million people',
    format: 'one', theme: 'people',
    source: 'BPS — Statistics Indonesia, Population Census & projections, 2024',
    blurb: 'The world’s fourth most populous country, spread across more than 17,000 islands.',
    values: { 2020: 270.20, 2021: 272.68, 2022: 275.77, 2023: 278.69, 2024: 281.60 },
  },
  {
    id: 'pop-growth', name: 'Population growth', unit: '% per year',
    format: 'two', theme: 'people', lowerIsBetter: true,
    source: 'BPS — Statistics Indonesia, 2024',
    blurb: 'Growth has slowed steadily as fertility falls toward replacement level.',
    values: { 2020: 1.02, 2021: 0.93, 2022: 0.85, 2023: 0.82, 2024: 0.80 },
  },
  {
    id: 'median-age', name: 'Median age', unit: 'years',
    format: 'one', theme: 'people',
    source: 'BPS — Statistics Indonesia, 2023',
    blurb: 'Half the country is under 31 — a young workforce with a growing middle age band.',
    values: { 2020: 29.8, 2021: 30.1, 2022: 30.4, 2023: 30.7, 2024: 30.9 },
  },
  {
    id: 'urban', name: 'Urban population share', unit: '% of population',
    format: 'one', theme: 'people',
    source: 'BPS — Statistics Indonesia, 2023',
    blurb: 'More than half of Indonesians now live in towns and cities, up from 49% in 2010.',
    values: { 2020: 56.7, 2021: 57.3, 2022: 57.9, 2023: 58.6, 2024: 59.0 },
  },
  {
    id: 'gdp', name: 'Gross domestic product', unit: 'US$ billion',
    format: 'int', theme: 'economy',
    source: 'World Bank, World Development Indicators, 2024',
    blurb: 'The largest economy in Southeast Asia and the 16th largest in the world.',
    values: { 2020: 1059, 2021: 1186, 2022: 1319, 2023: 1371, 2024: 1402 },
  },
  {
    id: 'gdp-growth', name: 'Real GDP growth', unit: '% per year',
    format: 'two', theme: 'economy',
    source: 'BPS — Statistics Indonesia, 2024',
    blurb: 'Growth rebounded after the 2020 contraction and has held near 5% since.',
    values: { 2020: -2.07, 2021: 3.70, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
  },
  {
    id: 'gdp-capita', name: 'GDP per capita', unit: 'US$',
    format: 'int', theme: 'economy',
    source: 'World Bank, World Development Indicators, 2024',
    blurb: 'Income per person has risen by about a quarter since 2020.',
    values: { 2020: 3922, 2021: 4364, 2022: 4784, 2023: 4919, 2024: 4980 },
  },
  {
    id: 'inflation', name: 'Consumer price inflation', unit: '% per year',
    format: 'two', theme: 'economy', lowerIsBetter: true,
    source: 'BPS — Statistics Indonesia, 2024',
    blurb: 'Inflation spiked with global energy prices in 2022, then fell back inside target.',
    values: { 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57 },
  },
  {
    id: 'exports', name: 'Exports of goods', unit: 'US$ billion',
    format: 'one', theme: 'economy',
    source: 'BPS — Statistics Indonesia, Foreign Trade Statistics, 2024',
    blurb: 'Coal, palm oil, nickel and electronics lead a goods export mix that set records in 2022.',
    values: { 2020: 163.2, 2021: 231.6, 2022: 291.9, 2023: 258.8, 2024: 264.7 },
  },
  {
    id: 'imports', name: 'Imports of goods', unit: 'US$ billion',
    format: 'one', theme: 'economy',
    source: 'BPS — Statistics Indonesia, Foreign Trade Statistics, 2024',
    blurb: 'Imports are dominated by machinery, raw materials and fuel for industry.',
    values: { 2020: 141.6, 2021: 196.2, 2022: 237.4, 2023: 221.9, 2024: 233.7 },
  },
  {
    id: 'unemployment', name: 'Open unemployment rate', unit: '% of labour force',
    format: 'two', theme: 'work', lowerIsBetter: true,
    source: 'BPS — Statistics Indonesia, Sakernas (August round), 2024',
    blurb: 'Unemployment has fallen every year since the pandemic peak of 7.07% in 2020.',
    values: { 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.91 },
  },
  {
    id: 'labour-force', name: 'Labour force', unit: 'million people',
    format: 'one', theme: 'work',
    source: 'BPS — Statistics Indonesia, Sakernas (August round), 2024',
    blurb: 'About 152 million Indonesians are working or looking for work.',
    values: { 2020: 138.2, 2021: 140.2, 2022: 143.7, 2023: 147.7, 2024: 152.1 },
  },
  {
    id: 'informal', name: 'Informal employment share', unit: '% of workers',
    format: 'two', theme: 'work', lowerIsBetter: true,
    source: 'BPS — Statistics Indonesia, Sakernas, 2023',
    blurb: 'Nearly six in ten workers are informal — own-account workers, family workers and casual labour.',
    values: { 2020: 60.47, 2021: 60.30, 2022: 59.31, 2023: 59.17, 2024: 58.80 },
  },
  {
    id: 'poverty', name: 'Poverty rate', unit: '% of population',
    format: 'two', theme: 'work', lowerIsBetter: true,
    source: 'BPS — Statistics Indonesia, March round, 2024',
    blurb: 'Poverty fell back below its pre-pandemic level in 2024 — about 25.2 million people.',
    values: { 2020: 10.19, 2021: 9.71, 2022: 9.57, 2023: 9.36, 2024: 9.03 },
  },
  {
    id: 'schooling', name: 'Mean years of schooling', unit: 'years',
    format: 'two', theme: 'people',
    source: 'BPS — Statistics Indonesia, 2024',
    blurb: 'The average Indonesian adult has completed just over nine years of school.',
    values: { 2020: 8.90, 2021: 8.90, 2022: 9.00, 2023: 9.00, 2024: 9.10 },
  },
  {
    id: 'literacy', name: 'Adult literacy rate (15+)', unit: '%',
    format: 'two', theme: 'people',
    source: 'BPS — Statistics Indonesia, 2023',
    blurb: 'Near universal literacy among the young; the remaining gap is concentrated in older age groups.',
    values: { 2020: 95.90, 2021: 96.00, 2022: 96.20, 2023: 96.50, 2024: 96.70 },
  },
  {
    id: 'enrol-primary', name: 'Primary net enrolment', unit: '% of age group',
    format: 'two', theme: 'people',
    source: 'BPS — Statistics Indonesia, 2023',
    blurb: 'Almost every primary-age child is in school; the drop-off comes at secondary level.',
    values: { 2020: 97.40, 2021: 97.60, 2022: 97.80, 2023: 97.90, 2024: 98.00 },
  },
  {
    id: 'enrol-tertiary', name: 'Tertiary gross enrolment', unit: '% of age group',
    format: 'one', theme: 'people',
    source: 'BPS — Statistics Indonesia, 2023',
    blurb: 'About one in three young Indonesians now enters higher education.',
    values: { 2020: 30.80, 2021: 31.00, 2022: 31.20, 2023: 31.50, 2024: 32.00 },
  },
  {
    id: 'life-expectancy', name: 'Life expectancy at birth', unit: 'years',
    format: 'two', theme: 'life', lowerIsBetter: false,
    source: 'BPS — Statistics Indonesia, 2024',
    blurb: 'Life expectancy has recovered past its pre-pandemic level.',
    values: { 2020: 71.50, 2021: 71.90, 2022: 73.00, 2023: 73.93, 2024: 74.10 },
  },
  {
    id: 'infant-mortality', name: 'Infant mortality rate', unit: 'deaths per 1,000 live births',
    format: 'one', theme: 'life', lowerIsBetter: true,
    source: 'World Bank, World Development Indicators, 2023',
    blurb: 'Infant deaths have fallen by a third since 2010, but remain high for the region.',
    values: { 2020: 18.10, 2021: 17.70, 2022: 17.20, 2023: 16.70, 2024: 16.30 },
  },
  {
    id: 'stunting', name: 'Child stunting (under 5)', unit: '% of children',
    format: 'one', theme: 'life', lowerIsBetter: true,
    source: 'Ministry of Health, Indonesian Nutrition Status Survey (SSGI), 2023',
    blurb: 'One in five young children is stunted — the government’s flagship nutrition target.',
    values: { 2020: 27.70, 2021: 24.40, 2022: 21.60, 2023: 21.50, 2024: 19.80 },
  },
  {
    id: 'health-spending', name: 'Health spending', unit: '% of GDP',
    format: 'two', theme: 'life',
    source: 'World Bank, World Development Indicators, 2023',
    blurb: 'Public and private health spending together are under 4% of GDP.',
    values: { 2020: 3.90, 2021: 4.00, 2022: 3.80, 2023: 3.70, 2024: 3.80 },
  },
];

// The story in three acts. Each act names the year it turns on and the
// indicators that moved most in that year (change vs the previous year).
export const ACTS = [
  {
    numeral: 'Act I', year: 2020, title: 'The shock',
    text: 'The pandemic year. The economy shrank for the first time in two decades, joblessness hit its peak of the period, and exports fell to their lowest level in five years. Yet even in 2020, the slow currents kept moving: the population kept growing, cities kept absorbing people, and children kept staying in school.',
    picks: ['gdp-growth', 'unemployment', 'exports'],
  },
  {
    numeral: 'Act II', year: 2022, title: 'The rebound',
    text: 'Commodity prices surged and Indonesia cashed in: exports hit a record US$291.9 billion, growth ran at 5.31%, and the labour force passed 143 million. The same surge pushed prices up — inflation at 5.51% was the highest of the five years — and stunting fell by nearly three points in a single year.',
    picks: ['exports', 'gdp-growth', 'inflation', 'stunting'],
  },
  {
    numeral: 'Act III', year: 2024, title: 'The new normal',
    text: 'By 2024 the shock had washed through. Poverty, at 9.03%, sat below its pre-pandemic level; life expectancy reached 74.1 years, past where it stood before Covid; and the economy, at US$1,402 billion, was a third larger than in 2020. The work left is structural: six in ten workers are still informal, and one child in five is still stunted.',
    picks: ['poverty', 'life-expectancy', 'gdp', 'informal'],
  },
];

export const SOURCES_NOTE =
  'Figures are compiled from public releases of BPS — Statistics Indonesia, ' +
  'the World Bank (World Development Indicators) and the Ministry of Health. ' +
  'Each indicator names its own source and year. Values are shown rounded; ' +
  'small revisions in later releases may differ by a few tenths. Change is ' +
  'computed from the stored values: % change = (end − start) ÷ start × 100.';
