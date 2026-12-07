The success-metrics field for campaigns: primary KPI, secondary KPIs, a custom metric and optional targets.

**Classes used:** `.vzkpi`, `.vzchoices`, `.vzchoice`, `.vzkpi-add`, `.vzkpi-tgts`, `.vzkpi-tgt`

### Usage
- **Primary KPI:** required, single choice (`role="radiogroup"`). It never also appears as a secondary KPI.
- **Secondary KPIs:** optional, any number, toggle pills. A custom metric is added as a selected pill after the list.
- **List (10, sentence case):** Reach, Engagement rate, Conversions, Brand awareness, Website traffic, Sales revenue, Lead generation, Social followers, Video views, Click-through rate.
- **Targets:** one row per picked metric, in the order primary, secondary, custom. Free text, so “+15% lift” and “2M” both work.
