let id = 0;
const make = (type, title, chart = false) => ({
  id: id++,
  type,
  title,
  chart,
  tags: [id % 2 ? "My docs" : "Sharing", ...(id % 3 === 0 ? ["Favorites"] : [])],
});

export const sections = [
  {
    title: "Previous 7 days",
    docs: [
      make("file", "2023 Product Rollout Plan"),
      make("file", "2025 Product Rollout Plan"),
      make("web", "User Behavior Study Results"),
      make("slides", "Sales Projections Review"),
    ],
  },
  {
    title: "Previous 30 days",
    docs: [
      make("file", "Product Launch Strategy"),
      make("web", "Customer Insights and Engagement", true),
      make("slides", "Market Trends Overview"),
      make("file", "Funding Round Update"),
      make("file", "2023 Product Rollout Plan", true),
      make("slides", "Sales Projections Review"),
      make("file", "Investor Update: Growth"),
      make("file", "2023 Product Rollout Plan"),
    ],
  },
  {
    title: "Previous 3 months",
    faded: true,
    docs: [
      make("web", "User Behavior Study Results"),
      make("file", "2023 Product Rollout Plan"),
      make("slides", "Sales Projections Review"),
      make("file", "2023 Product Rollout Plan"),
    ],
  },
];