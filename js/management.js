window.CSManagement = (() => {

    const KEY = "cs-executive-management-v1";

    const roleNames = {
        president: "President",
        "vice-president": "Vice President",
        secretary: "Secretary",
        "assistant-secretary": "Assistant Secretary",
        treasurer: "Treasurer",
        "assistant-treasurer": "Assistant Treasurer",
        marketing: "Marketing Head",
        "social-media": "Social Media Manager",
        designer: "Designer",
        "event-head": "Head of Event Coordination",
        academic: "Academic Event Coordinator",
        "non-academic": "Non-Academic Event Coordinator"
    };

    const departments = {
        president: "Executive Leadership",
        "vice-president": "Executive Leadership",
        secretary: "Administration",
        "assistant-secretary": "Administration",
        treasurer: "Finance",
        "assistant-treasurer": "Finance",
        marketing: "Marketing & Media",
        "social-media": "Marketing & Media",
        designer: "Marketing & Media",
        "event-head": "Event Management",
        academic: "Event Management",
        "non-academic": "Event Management"
    };

    const taskStatuses = [
        "Pending",
        "In Progress",
        "Awaiting Approval",
        "Revision Required",
        "Completed",
        "Rejected"
    ];

    function load() {
        const raw = localStorage.getItem(KEY);

        return raw ? JSON.parse(raw) : {
            members: [],
            tasks: [],
            logs: [],
            announcements: []
        };
    }

    function save(data) {
        localStorage.setItem(KEY, JSON.stringify(data));
    }

    function uid() {
        return Date.now().toString(36) +
            Math.random().toString(36).slice(2, 9);
    }

    function make(tag, className, text) {
        const element = document.createElement(tag);

        if (className) element.className = className;

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;
    }

    function action(text, className, handler) {
        const button = make("button", className, text);

        button.type = "button";
        button.addEventListener("click", handler);

        return button;
    }

    function roleId() {
        return sessionStorage.getItem("cs-demo-role");
    }

    function actor() {
        return roleNames[roleId()] || "Demo member";
    }

    function log(data, message) {
        data.logs.unshift({
            id: uid(),
            actor: actor(),
            message: message,
            date: new Date().toISOString()
        });

        data.logs = data.logs.slice(0, 500);
    }

    function notify(message) {
        document.querySelector(".management-toast")?.remove();

        const toast = make(
            "div",
            "management-toast",
            message
        );

        toast.setAttribute("role", "status");
        document.body.append(toast);

        setTimeout(() => toast.remove(), 3500);
    }

    function commit(data, message) {
        try {
            log(data, message);
            save(data);
            notify(message);
            return true;
        } catch (error) {
            notify("Unable to save changes: " + error.message);
            return false;
        }
    }

    function field(name, label, type, value = "", options = []) {

        const wrapper = make(
            "label",
            "management-field",
            label
        );

        let input;

        if (type === "select") {

            input = document.createElement("select");

            options.forEach(option => {

                if (typeof option === "string") {
                    input.add(new Option(option, option));
                } else {
                    input.add(new Option(
                        option.label,
                        option.value
                    ));
                }

            });

        } else if (type === "textarea") {

            input = document.createElement("textarea");
            input.rows = 4;

        } else {

            input = document.createElement("input");
            input.type = type;

        }

        input.name = name;
        input.value = value;

        wrapper.append(input);

        return wrapper;
    }

    function modal(title, fields, onSave) {

        const dialog = make(
            "dialog",
            "management-dialog"
        );

        const form = make("form");

        const heading = make(
            "div",
            "management-heading"
        );

        heading.append(
            make("h2", "", title),
            action("Close", "button secondary",
                () => dialog.close())
        );

        dialog.append(heading);

        fields.forEach(item => form.append(item));

        const submit = make(
            "button",
            "button primary",
            "Save Changes"
        );

        submit.type = "submit";

        form.append(submit);

        form.addEventListener("submit", event => {

            event.preventDefault();

            const values = Object.fromEntries(
                new FormData(form)
            );

            if (onSave(values, form) !== false) {
                dialog.close();
            }

        });

        dialog.append(form);

        dialog.addEventListener(
            "close",
            () => dialog.remove(),
            { once: true }
        );

        document.body.append(dialog);
        dialog.showModal();

        return dialog;
    }

    function heading(content, title, description, button) {

        const header = make(
            "div",
            "management-heading"
        );

        const text = make("div");

        text.append(
            make("h2", "", title),
            make("p", "muted", description)
        );

        header.append(text);

        if (button) header.append(button);

        content.append(header);
    }

    function empty(content, message) {

        content.append(
            make("div", "management-empty", message)
        );

    }

    function stats(content, items) {

        const grid = make(
            "div",
            "portal-stat-grid"
        );

        items.forEach(([label, value]) => {

            const card = make(
                "article",
                "portal-stat"
            );

            card.append(
                make("p", "", label),
                make("strong", "", String(value))
            );

            grid.append(card);

        });

        content.append(grid);
    }

    // ======================================
    // EXECUTIVE MEMBER MANAGEMENT
    // ======================================

    function editMember(existing, refresh) {

        const member = existing || {
            name: "",
            username: "",
            email: "",
            role: "designer",
            phone: "",
            term: "",
            status: "Active"
        };

        const roleOptions = Object.entries(roleNames)
            .map(([value, label]) => ({ value, label }));

        const fields = [
            field("name", "Full Name", "text", member.name),
            field("username", "Username", "text", member.username),
            field("email", "Email Address", "email", member.email),
            field("role", "Executive Role", "select",
                member.role, roleOptions),
            field("phone", "Phone Number", "tel", member.phone),
            field("term", "Board Term", "text", member.term),
            field("status", "Account Status", "select",
                member.status, ["Active", "Suspended"])
        ];

        ["name", "username", "email", "term"].forEach(name => {

            const input = fields
                .flatMap(item => [...item.querySelectorAll("input")])
                .find(item => item.name === name);

            if (input) input.required = true;

        });

        modal(
            existing ? "Edit Executive Member" : "Add Executive Member",
            fields,
            values => {

                const data = load();

                values.name = values.name.trim();
                values.username = values.username.trim();
                values.email = values.email.trim().toLowerCase();
                values.term = values.term.trim();

                if (!values.name || !values.username || !values.term) {
                    notify("Please complete all required fields.");
                    return false;
                }

                const duplicate = data.members.some(item =>
                    item.id !== existing?.id &&
                    (
                        item.email.toLowerCase() === values.email ||
                        item.username.toLowerCase() ===
                            values.username.toLowerCase()
                    )
                );

                if (duplicate) {
                    notify("This email or username already exists.");
                    return false;
                }

                const record = {
                    ...member,
                    ...values,
                    id: existing?.id || uid(),
                    department: departments[values.role],
                    createdAt: existing?.createdAt ||
                        new Date().toISOString()
                };

                if (existing) {

                    data.members = data.members.map(item =>
                        item.id === existing.id ? record : item
                    );

                } else {

                    data.members.push(record);

                }

                if (!commit(
                    data,
                    existing
                        ? "Member updated: " + record.name
                        : "Member added: " + record.name
                )) return false;

                refresh();
                return true;

            }
        );

    }

    function memberPage(content) {

        let search = "";
        let selectedRole = "all";
        let selectedStatus = "all";

        function render() {

            const data = load();

            content.replaceChildren();

            heading(
                content,
                "Executive Members",
                "Manage individual executive member profiles.",
                action("+ Add Member", "button primary",
                    () => editMember(null, render))
            );

            stats(content, [
                ["Total Members", data.members.length],
                ["Active Members",
                    data.members.filter(m => m.status === "Active").length],
                ["Suspended",
                    data.members.filter(m => m.status === "Suspended").length],
                ["Departments",
                    new Set(data.members.map(m => m.department)).size]
            ]);

            const panel = make("section", "portal-panel");

            const toolbar = make("div", "management-toolbar");

            const searchInput = make("input");

            searchInput.placeholder = "Search name, username or email";
            searchInput.value = search;

            const roleFilter = make("select");

            roleFilter.add(new Option("All Roles", "all"));

            Object.entries(roleNames).forEach(([value, label]) => {
                roleFilter.add(new Option(label, value));
            });

            roleFilter.value = selectedRole;

            const statusFilter = make("select");

            [
                ["all", "All Statuses"],
                ["Active", "Active"],
                ["Suspended", "Suspended"]
            ].forEach(([value, label]) => {
                statusFilter.add(new Option(label, value));
            });

            statusFilter.value = selectedStatus;

            toolbar.append(
                searchInput,
                roleFilter,
                statusFilter
            );

            panel.append(toolbar);

            const list = make("div", "management-list");

            panel.append(list);

            function renderList() {

                list.replaceChildren();

                const members = load().members.filter(member => {

                    const matchesSearch = [
                        member.name,
                        member.email,
                        member.username
                    ].join(" ").toLowerCase()
                        .includes(search.toLowerCase());

                    return matchesSearch &&
                        (selectedRole === "all" ||
                            member.role === selectedRole) &&
                        (selectedStatus === "all" ||
                            member.status === selectedStatus);

                });

                if (!members.length) {
                    empty(list, "No executive members found.");
                }

                members.forEach(member => {

                    const row = make(
                        "article",
                        "management-record"
                    );

                    const avatar = make(
                        "div",
                        "portal-avatar",
                        member.name.split(" ")
                            .map(word => word[0])
                            .slice(0, 2).join("").toUpperCase()
                    );

                    const info = make(
                        "div",
                        "management-record-info"
                    );

                    info.append(
                        make("strong", "", member.name),
                        make("p", "", roleNames[member.role]),
                        make("small", "",
                            member.email + " | " + member.term),
                        make("small", "",
                            "Username: " + member.username)
                    );

                    const controls = make(
                        "div",
                        "management-actions"
                    );

                    controls.append(
                        make("span", "portal-tag", member.status),

                        action("Edit", "button secondary",
                            () => editMember(member, render)),

                        action(
                            member.status === "Active"
                                ? "Suspend" : "Reactivate",
                            "button secondary",
                            () => {

                                const fresh = load();

                                const target = fresh.members.find(
                                    item => item.id === member.id
                                );

                                if (!target) return;

                                const nextStatus =
                                    target.status === "Active"
                                        ? "Suspended" : "Active";

                                if (!confirm(
                                    nextStatus + ": " + target.name + "?"
                                )) return;

                                target.status = nextStatus;

                                if (commit(
                                    fresh,
                                    "Member status updated: " + target.name
                                )) render();

                            }
                        )
                    );

                    if (member.status === "Active") {

                        controls.append(
                            action("Demo Portal", "button primary",
                                () => {

                                    window.open(csRoleURL(member.role, member.id), "_blank", "noopener");

                                })
                        );

                    }

                    row.append(avatar, info, controls);
                    list.append(row);

                });

            }

            searchInput.addEventListener("input", () => {
                search = searchInput.value;
                renderList();
            });

            roleFilter.addEventListener("change", () => {
                selectedRole = roleFilter.value;
                renderList();
            });

            statusFilter.addEventListener("change", () => {
                selectedStatus = statusFilter.value;
                renderList();
            });

            content.append(panel);

            renderList();

        }

        render();

    }

    // ======================================
    // TASK ASSIGNMENT SYSTEM
    // ======================================

    function editTask(existing, refresh) {

        const data = load();

        const members = data.members.filter(
            member => member.status === "Active"
        );

        if (!members.length) {
            notify("Add active executive members first.");
            return;
        }

        const task = existing || {
            title: "",
            description: "",
            assignee: members[0].id,
            deadline: "",
            priority: "Medium",
            status: "Pending"
        };

        const fields = [
            field("title", "Task Title", "text", task.title),
            field("description", "Task Description",
                "textarea", task.description),

            field("assignee", "Assign To", "select",
                task.assignee,
                members.map(member => ({
                    value: member.id,
                    label: member.name + " - " + roleNames[member.role]
                }))
            ),

            field("deadline", "Deadline", "date", task.deadline),

            field("priority", "Priority", "select",
                task.priority, ["Low", "Medium", "High", "Urgent"]),

            field("status", "Status", "select",
                task.status, taskStatuses)
        ];

        fields[0].querySelector("input").required = true;
        fields[2].querySelector("select").required = true;
        fields[3].querySelector("input").required = true;

        modal(
            existing ? "Edit Task" : "Assign New Task",
            fields,
            values => {

                const fresh = load();

                const assignee = fresh.members.find(
                    member => member.id === values.assignee &&
                        member.status === "Active"
                );

                if (!assignee) {
                    notify("Select an active executive member.");
                    return false;
                }

                if (!values.title.trim()) {
                    notify("Task title is required.");
                    return false;
                }

                const record = {
                    ...task,
                    ...values,
                    title: values.title.trim(),
                    id: existing?.id || uid(),
                    createdBy: existing?.createdBy || actor(),
                    createdAt: existing?.createdAt ||
                        new Date().toISOString()
                };

                if (existing) {

                    fresh.tasks = fresh.tasks.map(item =>
                        item.id === existing.id ? record : item
                    );

                } else {

                    fresh.tasks.push(record);

                }

                if (!commit(
                    fresh,
                    "Task saved: " + record.title
                )) return false;

                refresh();
                return true;

            }
        );

    }

    function taskPage(content, personal = false) {

        const manager = [
            "president",
            "vice-president"
        ].includes(roleId());

        function render() {

            const data = load();

            content.replaceChildren();

            heading(
                content,
                personal ? "My Tasks" : "Task Management",
                personal
                    ? "View and update your assigned work."
                    : "Assign and monitor executive responsibilities.",

                manager && !personal
                    ? action("+ Assign Task", "button primary",
                        () => editTask(null, render))
                    : null
            );

            const currentMemberId =
                sessionStorage.getItem("cs-demo-member");

            if (personal && !currentMemberId) {

                const members = data.members.filter(member =>
                    member.role === roleId() &&
                    member.status === "Active"
                );

                const select = make("select");

                select.add(new Option(
                    "Select your demo member profile", ""
                ));

                members.forEach(member => {
                    select.add(new Option(member.name, member.id));
                });

                select.addEventListener("change", () => {

                    if (!select.value) return;

                    sessionStorage.setItem(
                        "cs-demo-member", select.value
                    );

                    render();

                });

                const panel = make("section", "portal-panel");

                panel.append(
                    make("p", "muted",
                        "Choose an individual member to test assigned tasks."),
                    select
                );

                content.append(panel);

                return;

            }

            const currentMember = data.members.find(member =>
                member.id === currentMemberId &&
                member.role === roleId() &&
                member.status === "Active"
            );

            let tasks = data.tasks;

            if (personal || !manager) {

                tasks = currentMember
                    ? tasks.filter(task =>
                        task.assignee === currentMember.id)
                    : [];

            }

            stats(content, [
                ["Total Tasks", tasks.length],
                ["In Progress", tasks.filter(t =>
                    t.status === "In Progress").length],
                ["Awaiting Approval", tasks.filter(t =>
                    t.status === "Awaiting Approval").length],
                ["Completed", tasks.filter(t =>
                    t.status === "Completed").length]
            ]);

            const panel = make("section", "portal-panel");

            if (!tasks.length) {

                empty(panel, "No assigned tasks.");

            }

            tasks.forEach(task => {

                const row = make("article", "management-record");

                const info = make(
                    "div", "management-record-info"
                );

                const assignee = data.members.find(
                    member => member.id === task.assignee
                );

                info.append(
                    make("strong", "", task.title),
                    make("p", "", task.description),
                    make("small", "",
                        "Assigned to: " +
                        (assignee?.name || "Unknown member")),
                    make("small", "",
                        "Deadline: " + task.deadline +
                        " | Priority: " + task.priority)
                );

                if (task.feedback) {

                    info.append(
                        make("p", "task-feedback",
                            "Feedback: " + task.feedback)
                    );

                }

                const controls = make(
                    "div", "management-actions"
                );

                controls.append(
                    make("span", "portal-tag", task.status)
                );

                if (manager && !personal) {

                    controls.append(
                        action("Edit", "button secondary",
                            () => editTask(task, render))
                    );

                } else if (
                    !["Completed", "Rejected", "Awaiting Approval"]
                        .includes(task.status)
                ) {

                    if (["Pending", "Revision Required"].includes(task.status)) {

                        controls.append(
                            action("Start Work", "button secondary",
                                () => updateTask(
                                    task.id,
                                    "In Progress",
                                    render
                                ))
                        );

                    }

                    controls.append(
                        action(
                            "Submit for Approval",
                            "button primary",
                            () => {

                                modal(
                                    "Submit Completed Work",
                                    [
                                        field(
                                            "submission",
                                            "Submission notes or file link",
                                            "textarea"
                                        )
                                    ],
                                    values => updateTask(
                                        task.id,
                                        "Awaiting Approval",
                                        render,
                                        values.submission
                                    )
                                );

                            }
                        )
                    );

                }

                row.append(info, controls);
                panel.append(row);

            });

            content.append(panel);

        }

        render();

    }

    function updateTask(id, status, refresh, submission) {

        const data = load();

        const task = data.tasks.find(item => item.id === id);

        const member = data.members.find(item =>
            item.id === sessionStorage.getItem("cs-demo-member") &&
            item.role === roleId() &&
            item.status === "Active"
        );

        if (!task || !member || task.assignee !== member.id) {
            notify("Task assignment unavailable.");
            return false;
        }

        if (
            !["Pending", "In Progress", "Revision Required"]
                .includes(task.status)
        ) return false;

        task.status = status;

        if (submission !== undefined) {
            task.submission = submission;
        }

        task.updatedAt = new Date().toISOString();

        if (!commit(data, "Task updated: " + task.title)) {
            return false;
        }

        refresh();
        return true;

    }

    // ======================================
    // APPROVAL CENTER
    // ======================================

    function approvalPage(content) {

        function render() {

            const data = load();

            content.replaceChildren();

            const pending = data.tasks.filter(task =>
                task.status === "Awaiting Approval"
            );

            heading(
                content,
                "Approval Center",
                "Review submitted executive work."
            );

            stats(content, [
                ["Awaiting Review", pending.length],
                ["Approved", data.tasks.filter(t =>
                    t.status === "Completed").length],
                ["Revision Required", data.tasks.filter(t =>
                    t.status === "Revision Required").length],
                ["Rejected", data.tasks.filter(t =>
                    t.status === "Rejected").length]
            ]);

            const panel = make("section", "portal-panel");

            if (!pending.length) {
                empty(panel, "No pending approval requests.");
            }

            pending.forEach(task => {

                const record = make(
                    "article",
                    "management-record"
                );

                const info = make(
                    "div",
                    "management-record-info"
                );

                const member = data.members.find(
                    item => item.id === task.assignee
                );

                info.append(
                    make("strong", "", task.title),
                    make("p", "",
                        "Submitted by: " +
                        (member?.name || "Member")),
                    make("p", "",
                        task.submission || "No submission notes.")
                );

                const actions = make(
                    "div",
                    "management-actions"
                );

                [
                    ["Approve", "Completed", "button primary"],
                    ["Request Revision", "Revision Required",
                        "button secondary"],
                    ["Reject", "Rejected", "button danger"]
                ].forEach(([label, status, className]) => {

                    actions.append(
                        action(label, className, () => {

                            modal(
                                label + " Task",
                                [
                                    field(
                                        "feedback",
                                        "Review Feedback",
                                        "textarea"
                                    )
                                ],
                                values => {

                                    const fresh = load();

                                    const target = fresh.tasks.find(
                                        item => item.id === task.id
                                    );

                                    if (!target ||
                                        target.status !== "Awaiting Approval") {

                                        notify("Request is no longer pending.");
                                        return false;

                                    }

                                    if (status !== "Completed" &&
                                        !values.feedback.trim()) {

                                        notify("Please provide review feedback.");
                                        return false;

                                    }

                                    target.status = status;
                                    target.feedback = values.feedback;
                                    target.reviewedBy = actor();
                                    target.reviewedAt =
                                        new Date().toISOString();

                                    if (!commit(
                                        fresh,
                                        label + ": " + target.title
                                    )) return false;

                                    render();
                                    return true;

                                }
                            );

                        })
                    );

                });

                record.append(info, actions);

                panel.append(record);

            });

            content.append(panel);

        }

        render();

    }

    // ======================================
    // DEPARTMENT MONITORING
    // ======================================

    function departmentPage(content) {

        const data = load();

        heading(
            content,
            "Department Overview",
            "Monitor executive teams and their progress."
        );

        const grid = make(
            "div",
            "department-grid"
        );

        [...new Set(Object.values(departments))]
            .forEach(department => {

                const members = data.members.filter(
                    member => member.department === department
                );

                const tasks = data.tasks.filter(task =>
                    members.some(member =>
                        member.id === task.assignee)
                );

                const completed = tasks.filter(task =>
                    task.status === "Completed"
                ).length;

                const percent = tasks.length
                    ? Math.round(completed / tasks.length * 100)
                    : 0;

                const panel = make(
                    "section",
                    "portal-panel"
                );

                panel.append(
                    make("h3", "", department),
                    make("p", "muted",
                        members.length + " Executive Members"),
                    make("strong", "",
                        completed + " / " + tasks.length +
                        " Tasks Completed")
                );

                const track = make(
                    "div",
                    "department-progress"
                );

                const fill = make("div");

                fill.style.width = percent + "%";

                track.append(fill);
                panel.append(track);

                panel.append(
                    make("p", "muted", percent + "% Complete")
                );

                members.forEach(member => {

                    panel.append(
                        make("div", "portal-list-row",
                            member.name + " - " +
                            roleNames[member.role])
                    );

                });

                grid.append(panel);

            });

        content.append(grid);

    }

    // ======================================
    // ANNOUNCEMENTS
    // ======================================

    function announcementPage(content) {

        function render() {

            const data = load();

            content.replaceChildren();

            const manager = [
                "president",
                "vice-president",
                "secretary"
            ].includes(roleId());

            heading(
                content,
                "Announcements",
                "Official executive board updates.",

                manager ? action(
                    "+ New Announcement",
                    "button primary",
                    () => {

                        const fields = [
                            field("title", "Title", "text"),
                            field("message", "Announcement", "textarea")
                        ];

                        fields.forEach(wrapper => {
                            wrapper.querySelector(
                                "input,textarea"
                            ).required = true;
                        });

                        modal(
                            "New Announcement",
                            fields,
                            values => {

                                if (!values.title.trim() ||
                                    !values.message.trim()) {
                                    notify("Complete all fields.");
                                    return false;
                                }

                                const fresh = load();

                                fresh.announcements.unshift({
                                    ...values,
                                    id: uid(),
                                    author: actor(),
                                    date: new Date().toISOString()
                                });

                                if (!commit(
                                    fresh,
                                    "Announcement published: " +
                                    values.title
                                )) return false;

                                render();
                                return true;

                            }
                        );

                    }
                ) : null
            );

            const panel = make("section", "portal-panel");

            if (!data.announcements.length) {
                empty(panel, "No announcements yet.");
            }

            data.announcements.forEach(item => {

                const article = make(
                    "article",
                    "management-record"
                );

                const info = make(
                    "div",
                    "management-record-info"
                );

                info.append(
                    make("strong", "", item.title),
                    make("p", "", item.message),
                    make("small", "",
                        item.author + " | " +
                        new Date(item.date).toLocaleString())
                );

                article.append(info);

                panel.append(article);

            });

            content.append(panel);

        }

        render();

    }

    // ======================================
    // ADMINISTRATIVE ACTIVITY LOG
    // ======================================

    function activityPage(content) {

        const data = load();

        heading(
            content,
            "Activity Logs",
            "Local demonstration history of executive operations."
        );

        const panel = make("section", "portal-panel");

        if (!data.logs.length) {
            empty(panel, "No activity recorded yet.");
        }

        data.logs.forEach(item => {

            const row = make(
                "div",
                "management-record"
            );

            const info = make(
                "div",
                "management-record-info"
            );

            info.append(
                make("strong", "", item.message),
                make("p", "", item.actor),
                make("small", "",
                    new Date(item.date).toLocaleString())
            );

            row.append(info);
            panel.append(row);

        });

        content.append(panel);

    }

    // ======================================
    // LIVE LOCAL DASHBOARD
    // ======================================

    function updateDashboard(content) {

        if (roleId() !== "president") return;

        const data = load();

        const grid = content.querySelector(
            ".portal-stat-grid"
        );

        if (grid) {

            const items = [
                ["Executive Members", data.members.length],
                ["Active Members", data.members.filter(member =>
                    member.status === "Active").length],
                ["Pending Tasks", data.tasks.filter(task =>
                    !["Completed", "Rejected"].includes(task.status)).length],
                ["Pending Approvals", data.tasks.filter(task =>
                    task.status === "Awaiting Approval").length]
            ];

            grid.replaceChildren();

            items.forEach(([label, value], index) => {

                const card = make(
                    "article",
                    "portal-stat"
                );

                card.append(
                    make("span", "stat-index", "0" + (index + 1)),
                    make("p", "", label),
                    make("strong", "", String(value)),
                    make("small", "", "Local records")
                );

                grid.append(card);

            });

        }

        const lower = content.querySelector(
            ".portal-two-columns"
        );

        if (lower) {

            lower.replaceChildren();

            const tasks = make("section", "portal-panel");

            tasks.append(make("h3", "", "Recent Tasks"));

            if (!data.tasks.length) {
                tasks.append(make("p", "muted", "No tasks assigned yet."));
            }

            data.tasks.slice(-5).reverse().forEach(task => {

                const row = make("div", "portal-list-row");

                row.append(
                    make("span", "", task.title),
                    make("span", "portal-tag", task.status)
                );

                tasks.append(row);

            });

            const activity = make("section", "portal-panel");

            activity.append(make("h3", "", "Recent Activity"));

            if (!data.logs.length) {
                activity.append(make("p", "muted", "No recorded activity."));
            }

            data.logs.slice(0, 5).forEach(item => {

                activity.append(
                    make("div", "portal-list-row", item.message)
                );

            });

            lower.append(tasks, activity);

        }

    }

    // ======================================
    // CONNECT MODULES TO EXISTING PORTALS
    // ======================================

    function render(page, content) {

        const role = roleId();

        const manager = [
            "president", "vice-president"
        ].includes(role);

        if (page === "Members" && role === "president") {
            memberPage(content);
            return true;
        }

        if (page === "Tasks" && manager) {
            taskPage(content);
            return true;
        }

        if (page === "My Tasks") {
            taskPage(content, true);
            return true;
        }

        if (page === "Approvals" && manager) {
            approvalPage(content);
            return true;
        }

        if (page === "Departments" && manager) {
            departmentPage(content);
            return true;
        }

        if (page === "Announcements") {
            announcementPage(content);
            return true;
        }

        if (page === "Activity Logs" && role === "president") {
            activityPage(content);
            return true;
        }

        return false;

    }

    return {
        render,
        updateDashboard
    };

})();

