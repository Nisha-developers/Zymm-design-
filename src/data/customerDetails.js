const vertex = {
  legalName: "Vertex Financial Services, Inc",
  email: "lee@vertexfin.com",
  website: "vertexfin.com",
  location: "San Francisco, California, United States of America",
  founded: "April 2012",
  founders: "James Karen Lee",
  linkedin: "Vertex Financial",
  employees: "200-500",
};

export const getDetails = (account) =>
  account === "Vertex Financial Services" ? vertex : {};

export const metrics = [
  { title: "Response Rate", value: "92%", badge: "Very Good", good: true,
    note: "Response rate indicates the percentage of recipients who respond to emails or surveys." },
  { title: "Email Exchange Rate", value: "1,198", badge: "High",
    note: "Email exchange rate reflects the percentage of emails that result in meaningful interactions." },
  { title: "Net Promoter Score", value: "75", badge: "High",
    note: "Net Promoter Score gauges customer loyalty by asking how likely they are to recommend you." },
  { title: "Customer Retention Rate", value: "85%", badge: "Excellent", good: true,
    note: "Customer retention rate measures the percentage of customers who remain with the company." },
];