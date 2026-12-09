const roles = {

    president: {
        name: "President",
        description: "Manage and oversee the entire society.",
        modules: [
            "Members", "Tasks", "Approvals", "Events",
            "Finance", "Departments", "Marketing",
            "Designs", "Reports", "Board Handover", "Executive Records",
            "Website Control", "Activity Logs"
        ],
        stats: [
            ["Executive Members", "16"],
            ["Active Events", "3"],
            ["Pending Tasks", "12"],
            ["Pending Approvals", "5"]
        ]
    },

    "vice-president": {
        name: "Vice President",
        description: "Coordinate departments and society operations.",
        modules: [
            "Executive Records", "Departments", "Tasks", "Approvals",
            "Events", "Members", "Reports"
        ],
        stats: [
            ["Active Departments", "4"],
            ["Assigned Tasks", "8"],
            ["Pending Reviews", "3"],
            ["Active Events", "3"]
        ]
    },

    secretary: {
        name: "Secretary",
        description: "Manage official society administration.",
        modules: [
            "Meetings", "Meeting Minutes", "Documents",
            "Attendance", "Member Records",
            "Announcements", "Reports"
        ],
        stats: [
            ["Upcoming Meetings", "2"],
            ["Pending Documents", "4"],
            ["Meeting Minutes", "6"],
            ["Member Records", "16"]
        ]
    },

    "assistant-secretary": {
        name: "Assistant Secretary",
        description: "Support documentation and administration.",
        modules: [
            "Meeting Minutes", "Documents",
            "Attendance", "Member Records", "Submissions"
        ],
        stats: [
            ["Assigned Documents", "4"],
            ["Draft Minutes", "2"],
            ["Pending Review", "3"],
            ["Completed Tasks", "8"]
        ]
    },

    treasurer: {
        name: "Treasurer",
        description: "Manage society finances and financial reports.",
        modules: [
            "Income", "Expenses", "Transactions",
            "Event Budgets", "Receipts",
            "Financial Approvals", "Financial Reports"
        ],
        stats: [
            ["Total Income", "LKR 120,000"],
            ["Total Expenses", "LKR 45,000"],
            ["Available Balance", "LKR 75,000"],
            ["Pending Transactions", "3"]
        ]
    },

    "assistant-treasurer": {
        name: "Assistant Treasurer",
        description: "Record and submit financial information.",
        modules: [
            "Income", "Expenses", "Receipts",
            "Event Collections", "Submissions"
        ],
        stats: [
            ["Draft Transactions", "5"],
            ["Uploaded Receipts", "12"],
            ["Pending Verification", "3"],
            ["Verified Records", "18"]
        ]
    },

    marketing: {
        name: "Marketing Head",
        description: "Manage sponsors, campaigns and promotion.",
        modules: [
            "Campaigns", "Sponsors", "Sponsorship Proposals",
            "Design Requests", "Content Approvals",
            "Social Media", "Marketing Reports"
        ],
        stats: [
            ["Active Campaigns", "3"],
            ["Potential Sponsors", "8"],
            ["Design Requests", "5"],
            ["Pending Approvals", "2"]
        ]
    },

    "social-media": {
        name: "Social Media Manager",
        description: "Manage social media content and publication.",
        modules: [
            "Content Calendar", "Approved Designs",
            "Draft Posts", "Scheduled Posts",
            "Published Posts", "Design Requests", "Analytics"
        ],
        stats: [
            ["Scheduled Posts", "5"],
            ["Approved Designs", "8"],
            ["Published Posts", "14"],
            ["Pending Captions", "3"]
        ]
    },

    designer: {
        name: "Designer",
        description: "Create and manage official creative assets.",
        modules: [
            "Design Requests", "My Designs",
            "Upload Designs", "Revisions",
            "Approved Designs", "Brand Assets"
        ],
        stats: [
            ["Assigned Designs", "6"],
            ["In Progress", "3"],
            ["Awaiting Approval", "2"],
            ["Approved Designs", "12"]
        ]
    },

    "event-head": {
        name: "Head of Event Coordination",
        description: "Oversee academic and non-academic events.",
        modules: [
            "All Events", "Event Proposals",
            "Academic Events", "Non-Academic Events",
            "Event Teams", "Event Budgets",
            "Event Checklists", "Event Reports"
        ],
        stats: [
            ["Upcoming Events", "3"],
            ["Active Proposals", "2"],
            ["Event Coordinators", "4"],
            ["Completed Events", "8"]
        ]
    },

    academic: {
        name: "Academic Event Coordinator",
        description: "Coordinate workshops and academic activities.",
        modules: [
            "Academic Events", "Event Proposals",
            "Speakers", "Registrations",
            "Attendance", "Certificates",
            "Event Checklists", "Event Reports"
        ],
        stats: [
            ["Academic Events", "3"],
            ["Registrations", "85"],
            ["Confirmed Speakers", "4"],
            ["Pending Tasks", "6"]
        ]
    },

    "non-academic": {
        name: "Non-Academic Event Coordinator",
        description: "Coordinate entertainment and social events.",
        modules: [
            "Non-Academic Events", "Event Proposals",
            "Contestants", "Performers",
            "Event Agenda", "Rehearsals",
            "Voting", "Event Checklists", "Event Reports"
        ],
        stats: [
            ["Upcoming Events", "2"],
            ["Contestants", "24"],
            ["Rehearsals", "3"],
            ["Pending Tasks", "8"]
        ]
    }
};

const roleId = sessionStorage.getItem("cs-demo-role");

if (!roleId || !Object.hasOwn(roles, roleId)) {
    location.replace(new URL("login.html", document.baseURI).href);
} else {
    initializePortal(roles[roleId]);
}

function node(tag, className, text) {

    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

function initializePortal(role) {

    const content = document.getElementById("portalContent");
    const navigation = document.getElementById("portalNavigation");

    const initials = role.name
        .split(" ")
        .map(word => word[0])
        .slice(0, 3)
        .join("");

    document.getElementById("sidebarRole").textContent =
        role.name;

    document.getElementById("sidebarAvatar").textContent =
        initials;

    document.getElementById("topAvatar").textContent =
        initials;

    document.title = role.name + " | CS Connect";

    const moduleList = [
        "Dashboard",
        ...window.CSNext.modules(role.modules),
        ...(["president", "vice-president", "secretary"].includes(document.body.dataset.role) ? ["Website Inquiries"] : []),
        ...(["president", "secretary", "assistant-secretary"].includes(document.body.dataset.role) ? ["General Members", "General Attendance"] : []),
        "My Tasks",
        "Messages",
        "Calendar",
        "Shared Files", "Announcements",
        "Notifications"
    ];

    const icons = {
        "Dashboard": "01",
        "Members": "02",
        "Tasks": "03",
        "My Tasks": "03",
        "Approvals": "04",
        "Events": "05",
        "Finance": "06",
        "Messages": "07",
        "Calendar": "08",
        "Website Control": "09"
    };

    [...new Set(moduleList)].forEach((page, index) => {

        const button = node("button", "portal-nav");

        button.dataset.page = page;

        const icon = node(
            "span",
            "nav-symbol",
            icons[page] || String(index + 1).padStart(2, "0")
        );

        button.append(icon, node("span", "", page));

        navigation.append(button);

    });

    function showDashboard() {

        const welcome = node("section", "portal-welcome");

        const text = node("div");

        text.append(
            node("div", "eyebrow", "YOUR EXECUTIVE WORKSPACE"),
            node("h2", "", "Welcome, " + role.name + "."),
            node("p", "", role.description)
        );

        const date = node(
            "div",
            "dashboard-date",
            new Date().toLocaleDateString("en-GB", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            })
        );

        welcome.append(text, date);

        content.append(welcome);

        const stats = node("div", "portal-stat-grid");

        role.stats.forEach(([label, value], index) => {

            const card = node("article", "portal-stat");

            card.append(
                node("span", "stat-index", "0" + (index + 1)),
                node("p", "", label),
                node("strong", "", value),
                node("small", "", "Sample data")
            );

            stats.append(card);

        });

        content.append(stats);

        const tools = node("section", "portal-panel");

        tools.append(
            node("h3", "", "Quick Access"),
            node("p", "muted", "Your executive management modules.")
        );

        const grid = node("div", "quick-access-grid");

        role.modules.forEach(module => {

            const button = node("button", "quick-access");

            button.append(
                node("strong", "", module),
                node("span", "", "Open workspace")
            );

            button.addEventListener("click", () => {
                navigate(module);
            });

            grid.append(button);

        });

        tools.append(grid);
        content.append(tools);

        const lower = node("div", "portal-two-columns");

        const tasks = node("section", "portal-panel");

        tasks.append(
            node("h3", "", "Recent Tasks"),
            node("p", "muted", "Demonstration task list")
        );

        [
            ["Review assigned work", "Pending"],
            ["Update department progress", "In progress"],
            ["Attend executive meeting", "Upcoming"]
        ].forEach(([name, status]) => {

            const row = node("div", "portal-list-row");

            row.append(
                node("span", "", name),
                node("span", "portal-tag", status)
            );

            tasks.append(row);

        });

        const activity = node("section", "portal-panel");

        activity.append(
            node("h3", "", "Announcements"),
            node("p", "muted", "Demonstration announcements"),
            node("div", "portal-list-row",
                "Welcome to the CS Connect executive workspace."),
            node("div", "portal-list-row",
                "Society updates will appear here.")
        );

        lower.append(tasks, activity);

        content.append(lower);

    }

    function showModule(page) {
        if (window.CSNext?.render(page, content)) return;
        if (window.CSInquiries?.render(page, content)) return;
        if (window.CSGeneral?.render(page, content)) return;
        if (window.CSModules?.render(page, content)) return;

        if (window.CSManagement?.render(page, content)) {
            return;
        }

        if (page === "Website Control") {

            const panel = node("section", "portal-panel");

            panel.append(
                node("h3", "", "Public Website Control Unit"),
                node("p", "muted",
                    "Manage the public website, events, boards and lecturers.")
            );

            const link = node(
                "a",
                "button primary",
                "Open Website Control Unit"
            );

            link.href = "admin/website-control.html";

            panel.append(link);

            content.append(panel);

            return;
        }

        if (page === "profile") {

            const panel = node("section", "portal-panel");

            panel.append(
                node("h3", "", "My Profile"),
                node("p", "", "Role: " + role.name),
                node("p", "muted",
                    "Personal account details will be connected later.")
            );

            content.append(panel);

            return;
        }

        if (page === "settings") {

            const panel = node("section", "portal-panel");

            panel.append(
                node("h3", "", "Portal Settings"),
                node("p", "muted", "Appearance: Premium Dark"),
                node("p", "muted",
                    "Account security will be enabled after authentication integration.")
            );

            const link = node(
                "a",
                "button secondary",
                "Switch Demo Role"
            );

            link.href = "login.html";

            panel.append(link);
            content.append(panel);

            return;
        }

        const panel = node("section", "portal-panel");

        panel.append(
            node("div", "eyebrow", "EXECUTIVE MODULE"),
            node("h2", "", page),
            node("p", "muted",
                "Workspace for " + role.name + ".")
        );

        const empty = node("div", "module-empty");

        empty.append(
            node("div", "module-empty-icon", "CS"),
            node("h3", "", page + " Workspace"),
            node("p", "",
                "This interface is ready for its functional module."),
            node("span", "portal-tag", "UI DEVELOPMENT")
        );

        panel.append(empty);

        content.append(panel);

    }

    function navigate(page) {

        const allowed = [
            ...moduleList,
            "profile",
            "settings",
            "notifications"
        ];

        if (!allowed.includes(page)) return;

        if (page === "notifications") {
            page = "Notifications";
        }

        document.getElementById("pageTitle").textContent =
            page.charAt(0).toUpperCase() + page.slice(1);

        document.querySelectorAll(".portal-nav[data-page]")
            .forEach(button => {

                button.classList.toggle(
                    "active",
                    button.dataset.page === page
                );

            });

        content.replaceChildren();

        if (page === "Dashboard") {
            showDashboard();

            window.CSManagement?.updateDashboard(content);
        } else {
            showModule(page);
        }

        document.getElementById("portalSidebar")
            .classList.remove("open");

        document.getElementById("portalMenu")
            .setAttribute("aria-expanded", "false");

        window.scrollTo(0, 0);

    }

    document.querySelectorAll("[data-page]")
        .forEach(button => {

            button.addEventListener("click", () => {
                navigate(button.dataset.page);
            });

        });

    document.getElementById("portalMenu")
        .addEventListener("click", () => {

            const open = document
                .getElementById("portalSidebar")
                .classList.toggle("open");

            document.getElementById("portalMenu")
                .setAttribute("aria-expanded", String(open));

        });

    document.getElementById("logoutButton")
        .addEventListener("click", () => {

            sessionStorage.removeItem("cs-demo-role");
            sessionStorage.removeItem("cs-demo-member");

            location.href = new URL("login.html", document.baseURI).href;

        });

    navigate("Dashboard");
    window.CSGeneral?.refreshIdentity();

}





