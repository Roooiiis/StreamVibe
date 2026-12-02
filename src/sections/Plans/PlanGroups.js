const PlanGroups = [
  {
    title: 'Monthly',
    isActive: true,
    items: [
      {
        title: 'Basic Plan',
        description: 'Enjoy an extensive library of movies and shows, featuring a range of content, including recently released titles.',
        price: {
          value: '$9.99',
          period: '/montly',
        },
      },
      {
        title: 'Standard Plan',
        description: 'Access to a wider selection of movies and shows, including most new releases and exclusive content',
        price: {
          value: '$12.99',
          period: '/montly',
        },
      },
      {
        title: 'Premium Plan',
        description: 'Access to a widest selection of movies and shows, including all new releases and Offline Viewing',
        price: {
          value: '$14.99',
          period: '/montly',
        },
      }
    ]
  },
  {
    title: 'Yearly',
    items: [
      {
        title: 'Basic Plan',
        description: 'Enjoy an extensive library of movies and shows, featuring a range of content, including recently released titles.',
        price: {
          value: '$79.99',
          period: '/yearly',
        },
      },
      {
        title: 'Standard Plan',
        description: 'Access to a wider selection of movies and shows, including most new releases and exclusive content',
        price: {
          value: '$119.99',
          period: '/yearly',
        },
      },
      {
        title: 'Premium Plan',
        description: 'Access to a widest selection of movies and shows, including all new releases and Offline Viewing',
        price: {
          value: '$169.99',
          period: '/yearly',
        },
      }
    ]
  },
];

export default PlanGroups;