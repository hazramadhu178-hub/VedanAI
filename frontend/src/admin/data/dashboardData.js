export const AVATARS = {
  alina:
    'https://images.pexels.com/photos/5725145/pexels-photo-5725145.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=200',
  ellaRose:
    'https://images.pexels.com/photos/325865/pexels-photo-325865.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=200',
  ruben:
    'https://images.pexels.com/photos/7717254/pexels-photo-7717254.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=200',
  vinnie:
    'https://images.pexels.com/photos/5308640/pexels-photo-5308640.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=200',
  eliot:
    'https://images.pexels.com/photos/35681211/pexels-photo-35681211.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=200',
  brodie:
    'https://images.pexels.com/photos/6497112/pexels-photo-6497112.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=200',
};
export const KPI_WIDGETS = [
  {
    id: 'orders',
    title: 'Total Orders',
    subtitle: 'Last year expenses',
    value: '1896',
    gradientClass: 'bg-midnight-bloom',
  },
  {
    id: 'clients',
    title: 'Clients',
    subtitle: 'Total Clients Profit',
    value: '$ 568',
    gradientClass: 'bg-arielle-smile',
  },
  {
    id: 'followers',
    title: 'Followers',
    subtitle: 'People Interested',
    value: '46%',
    gradientClass: 'bg-grow-early',
  },
];
export const SALES_REPORT_DATA = {
  last: {
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
    datasets: [
      {
        label: 'Dataset 1',
        data: [16, 93, 83, 21, 75, 100, 57],
        backgroundColor: '#d92550',
        borderColor: '#d92550',
      },
      {
        label: 'Dataset 2',
        data: [55, 57, 29, 40, 27, 84, 94],
        backgroundColor: '#127bf2',
        borderColor: '#127bf2',
      },
      {
        label: 'Dataset 3',
        data: [16, 40, 4, 33, 52, 78, 65],
        backgroundColor: '#25a745',
        borderColor: '#25a745',
      },
    ],
  },
  current: {
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
    datasets: [
      {
        label: 'Dataset 1',
        data: [44, 76, 68, 52, 89, 94, 81],
        backgroundColor: '#d92550',
        borderColor: '#d92550',
      },
      {
        label: 'Dataset 2',
        data: [69, 63, 48, 66, 58, 91, 87],
        backgroundColor: '#127bf2',
        borderColor: '#127bf2',
      },
      {
        label: 'Dataset 3',
        data: [31, 54, 28, 47, 69, 84, 73],
        backgroundColor: '#25a745',
        borderColor: '#25a745',
      },
    ],
  },
};
export const TOP_AUTHORS_LAST = [
  {
    id: '1',
    name: 'Ella-Rose Henry',
    role: 'Web Developer',
    amount: 129,
    trend: 'down',
    avatar: AVATARS.ellaRose,
  },
  {
    id: '2',
    name: 'Ruben Tillman',
    role: 'UI Designer',
    amount: 54,
    trend: 'up',
    avatar: AVATARS.ruben,
  },
  {
    id: '3',
    name: 'Vinnie Wagstaff',
    role: 'Java Programmer',
    amount: 429,
    trend: 'neutral',
    avatar: AVATARS.vinnie,
  },
  {
    id: '4',
    name: 'Ella-Rose Henry',
    role: 'Web Developer',
    amount: 129,
    trend: 'down',
    avatar: AVATARS.ellaRose,
  },
  {
    id: '5',
    name: 'Eliot Huber',
    role: 'Systems Architect',
    amount: 312,
    trend: 'up',
    avatar: AVATARS.eliot,
  },
];
export const TOP_AUTHORS_CURRENT = [
  {
    id: 'c1',
    name: 'Ruben Tillman',
    role: 'UI Designer',
    amount: 284,
    trend: 'up',
    avatar: AVATARS.ruben,
  },
  {
    id: 'c2',
    name: 'Vinnie Wagstaff',
    role: 'Java Programmer',
    amount: 512,
    trend: 'up',
    avatar: AVATARS.vinnie,
  },
  {
    id: 'c3',
    name: 'Ella-Rose Henry',
    role: 'Web Developer',
    amount: 195,
    trend: 'neutral',
    avatar: AVATARS.ellaRose,
  },
  {
    id: 'c4',
    name: 'Brodie Valenzuela',
    role: 'Frontend Lead',
    amount: 340,
    trend: 'up',
    avatar: AVATARS.brodie,
  },
];
export const BANDWIDTH_DATA = {
  tab1: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    redSeries: [43, 5, 21, 74, 81, 17, 52],
    blueSeries: [25, 21, 98, 17, 89, 14, 11],
    highlightPercent: '175.5%',
    highlightArrow: '←',
    highlightLabel: 'increased server resources',
    stats: [
      { id: 's1', percentage: 63, label: 'Generated Leads', barColor: '#d92550' },
      { id: 's2', percentage: 32, label: 'Submitted Tickets', barColor: '#3ac47d' },
      { id: 's3', percentage: 71, label: 'Server Allocation', barColor: '#3f6ad8' },
      { id: 's4', percentage: 41, label: 'Generated Leads', barColor: '#f7b924' },
    ],
  },
  tab2: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    redSeries: [29, 64, 38, 86, 52, 79, 68],
    blueSeries: [61, 35, 82, 44, 92, 39, 74],
    highlightPercent: '214.2%',
    highlightArrow: '←',
    highlightLabel: 'optimized network throughput',
    stats: [
      { id: 's1', percentage: 78, label: 'Generated Leads', barColor: '#d92550' },
      { id: 's2', percentage: 54, label: 'Submitted Tickets', barColor: '#3ac47d' },
      { id: 's3', percentage: 84, label: 'Server Allocation', barColor: '#3f6ad8' },
      { id: 's4', percentage: 62, label: 'Generated Leads', barColor: '#f7b924' },
    ],
  },
};
