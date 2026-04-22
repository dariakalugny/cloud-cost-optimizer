import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const recommendations = [
    {
        title: "Stop idle Kubernetes workloads",
        owner: "Platform Engineering",
        savings: "$4,200 / year"
    },
    {
        title: "Rightsize database clusters",
        owner: "Data Engineering",
        savings: "$3,600 / year"
    },
    {
        title: "Clean unattached storage",
        owner: "Infrastructure",
        savings: "$1,320 / year"
    }
];
export default function App() {
    return (_jsxs("main", { className: "page-shell", children: [_jsxs("section", { className: "hero", children: [_jsx("p", { className: "eyebrow", children: "FinOps Platform" }), _jsx("h1", { children: "Make cloud savings visible, assignable, and safe to ship." }), _jsx("p", { className: "hero-copy", children: "Cloud Cost Optimizer helps CEOs, CTOs, engineers, and FinOps teams reduce waste with clear dashboards, ownership, and validated releases." }), _jsxs("div", { className: "metrics", children: [_jsxs("article", { children: [_jsx("span", { children: "Monthly spend" }), _jsx("strong", { children: "$48,210" })] }), _jsxs("article", { children: [_jsx("span", { children: "Projected savings" }), _jsx("strong", { children: "$9,120" })] }), _jsxs("article", { children: [_jsx("span", { children: "Open anomalies" }), _jsx("strong", { children: "3" })] })] })] }), _jsxs("section", { className: "grid", children: [_jsxs("article", { className: "panel", children: [_jsx("h2", { children: "Executive view" }), _jsx("p", { children: "Track savings impact, budget risk, and the teams creating measurable cloud efficiency gains." })] }), _jsxs("article", { className: "panel", children: [_jsx("h2", { children: "Engineering control" }), _jsx("p", { children: "Validate infrastructure changes in staging before production with CI/CD quality gates and release approvals." })] })] }), _jsxs("section", { className: "panel recommendations", children: [_jsxs("div", { className: "section-header", children: [_jsx("h2", { children: "Top recommendations" }), _jsx("p", { children: "Actionable work for engineering teams" })] }), _jsx("div", { className: "recommendation-list", children: recommendations.map((item) => (_jsxs("article", { className: "recommendation-card", children: [_jsx("h3", { children: item.title }), _jsx("p", { children: item.owner }), _jsx("strong", { children: item.savings })] }, item.title))) })] })] }));
}
