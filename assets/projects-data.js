// Every project on the site. Edit here: the home page shows the ones marked featured,
// the All Projects page shows them all, in this order.
window.PROJECTS = [
  {
    "title": "AP Invoice Review Agent",
    "cat": "ai",
    "ai": true,
    "img": "assets/projects/invoice-agent.svg?v=3",
    "alt": "Invoice agent pipeline: Claude extracts invoice fields, Python checks them, clean invoices post to QuickBooks and exceptions go to Slack approvers",
    "tags": [
      "Claude",
      "Python",
      "QuickBooks API",
      "Slack",
      "Zapier"
    ],
    "desc": "An accounts-payable agent where Claude reads emailed invoices into structured fields and Python checks them against POs, contracts and vendor records across 22 exception types. Clean invoices post as unpaid QuickBooks bills; exceptions go to the right approver in Slack. 100% decision accuracy and zero false auto-approvals on a 55-invoice test set, at about $0.14 per invoice.",
    "links": [
      {
        "href": "https://github.com/Vaishnav09/invoice-agent",
        "label": "Code on GitHub",
        "icon": "github"
      }
    ],
    "featured": true
  },
  {
    "title": "AI Revenue Monitoring System",
    "cat": "ai",
    "ai": true,
    "img": "assets/projects/revenue.svg",
    "alt": "Revenue monitor flagging a 63% drop with an AI root-cause breakdown by segment",
    "tags": [
      "Snowflake",
      "SQL",
      "n8n",
      "OpenAI"
    ],
    "desc": "Compares daily revenue in Snowflake with a 7-day rolling average, breaks any drop down by customer segment and uses OpenAI to write a business-ready root-cause explanation, sent as an email alert through n8n. It caught a ~63% drop and traced it to Mid-Market and Enterprise while SMB held steady.",
    "links": [
      {
        "href": "https://github.com/Vaishnav09/ai-powered-revenue-monitoring-system",
        "label": "Code on GitHub",
        "icon": "github"
      }
    ],
    "featured": true
  },
  {
    "title": "AMEX Customer Attrition Analysis",
    "cat": "analytics",
    "ai": false,
    "img": "assets/projects/amex.svg",
    "alt": "Customer attrition dashboard showing 16% attrition and $1.6M+ revenue at risk",
    "tags": [
      "Snowflake",
      "dbt Cloud",
      "Tableau"
    ],
    "desc": "A production-style pipeline (Snowflake raw tables, dbt staging to marts) that finds why credit card customers leave. It analyzed 3,441 customers, identified $1.6M+ in revenue at risk and flagged 28 high-value customers for immediate retention.",
    "links": [
      {
        "href": "https://public.tableau.com/views/AMEXCustomerAttritionDashboard/AMEXCustomerAtrrition?:language=en-US&:display_count=n&:origin=viz_share_link",
        "label": "Tableau dashboard",
        "icon": "tableau"
      }
    ],
    "featured": true
  },
  {
    "title": "Supply Chain Demand Forecasting",
    "cat": "ai",
    "ai": true,
    "img": "assets/projects/forecast.svg",
    "alt": "Demand forecast dashboard showing a 12-week forecast with 3.47% SMAPE",
    "tags": [
      "Python",
      "XGBoost",
      "scikit-learn",
      "Tableau"
    ],
    "desc": "An XGBoost model that forecasts 12 weeks of product demand at 3.47% SMAPE to support replenishment and safety-stock planning, plus root-cause analysis of 180K+ fulfillment orders to find shipping bottlenecks. Deployed as a live planning app.",
    "links": [
      {
        "href": "https://github.com/Vaishnav09/supply-chain-analytics-forecasting",
        "label": "Code on GitHub",
        "icon": "github"
      },
      {
        "href": "https://supply-chain-analytics-forecasting-ryz8appvtlnhr8dpgsrtzyc.streamlit.app/",
        "label": "Live app",
        "icon": "live"
      },
      {
        "href": "https://public.tableau.com/shared/KFRK3DXZW?:display_count=n&:origin=viz_share_link",
        "label": "Tableau dashboard",
        "icon": "tableau"
      }
    ],
    "featured": true
  },
  {
    "title": "Customer Sentiment & Product Performance",
    "cat": "ai",
    "ai": true,
    "img": "assets/projects/sentiment.svg",
    "alt": "Review sentiment dashboard with category share and price versus rating",
    "tags": [
      "Power BI",
      "Python",
      "NLP",
      "SQL Server"
    ],
    "desc": "An end-to-end BI solution over 280K+ reviews and 8K+ products, with a star-schema warehouse, ETL and NLP sentiment scoring. It showed price barely drives satisfaction (r ≈ 0.06) and that $10–$50 products earn the best ratings.",
    "links": [],
    "featured": false
  },
  {
    "title": "Airbnb Data Platform",
    "cat": "engineering",
    "ai": false,
    "img": "assets/projects/airbnb.svg",
    "alt": "Bronze, Silver and Gold pipeline layers feeding a star schema",
    "tags": [
      "Snowflake",
      "dbt",
      "SQL",
      "SCD Type 2"
    ],
    "desc": "A production-style ELT platform that moves raw Airbnb data through Bronze, Silver and Gold layers into a star schema, with incremental models, SCD Type 2 history and data quality checks.",
    "links": [
      {
        "href": "https://github.com/Vaishnav09/Airbnb-Data-Platform",
        "label": "Code on GitHub",
        "icon": "github"
      }
    ],
    "featured": false
  },
  {
    "title": "AI Product Impact Analysis",
    "cat": "ai",
    "ai": true,
    "img": "assets/projects/ai-impact.svg",
    "alt": "AI impact dashboard with user segments and an adoption funnel",
    "tags": [
      "Python",
      "pandas",
      "Product Analytics"
    ],
    "desc": "Measures whether AI features create real business value across adoption, engagement, churn and MRR, segmenting heavy, light and non-AI users. Repeat AI usage tracked strongly with retention, and the biggest drop-off sat between first and repeat use.",
    "links": [
      {
        "href": "https://github.com/Vaishnav09/ai-product-impact-analysis",
        "label": "Code on GitHub",
        "icon": "github"
      }
    ],
    "featured": false
  },
  {
    "title": "Real-Time Stock Market Pipeline",
    "cat": "engineering",
    "ai": false,
    "img": "assets/projects/stocks.svg",
    "alt": "Streaming pipeline from Finnhub through Kafka, MinIO, Airflow and dbt into Snowflake, with a live candlestick chart",
    "tags": [
      "Kafka",
      "Airflow",
      "dbt",
      "Power BI"
    ],
    "desc": "Streams live market data from the Finnhub API through Kafka and object storage, orchestrated by Airflow and modeled with dbt in Snowflake, ending in analytics-ready Power BI reporting.",
    "links": [
      {
        "href": "https://github.com/Vaishnav09/real-time-stocks-mds",
        "label": "Code on GitHub",
        "icon": "github"
      }
    ],
    "featured": false
  },
  {
    "title": "Walmart Supply Chain & Retail Database",
    "cat": "engineering",
    "ai": false,
    "img": "assets/projects/walmart.svg",
    "alt": "Entity-relationship diagram of products, orders, customers, vendors, inventory and returns",
    "tags": [
      "SQL Server",
      "PL/SQL",
      "Oracle APEX"
    ],
    "desc": "An enterprise-style relational database (normalized to 3NF) covering inventory, vendor fulfillment, orders, returns and Walmart+ subscriptions, with SQL analytics on delivery performance and vendor decisions.",
    "links": [
      {
        "href": "https://drive.google.com/file/d/1ZkQPfz2RpPTUFlxOWxytUxt2wAeYQgfu/view?usp=sharing",
        "label": "Project report",
        "icon": "doc"
      }
    ],
    "featured": false
  }
];
