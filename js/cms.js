let data = CMS.load();
let currentPage = "overview";
let editingId = null;

const content = document.getElementById("cmsContent");
const editor = document.getElementById("editorDialog");

const modules = {

    events: {
        title: "Events",
        singular: "Event",
        fields: [
            ["title", "Event Name", "text", true],

            ["category", "Event Category", "select", true,
                ["academic", "non-academic"]],

            ["status", "Event Status", "select", true,
                ["upcoming", "completed"]],

            ["startDate", "Start Date", "date", false],

            ["endDate", "End Date", "date", false],

            ["time", "Event Time", "time", false],

            ["venue", "Event Venue", "text", false],

            ["artwork", "Cover Text", "text", false],

            ["coverImage", "Cover Image URL or Filename",
                "text", false],

            ["description", "Short Description",
                "textarea", true],

            ["fullDescription", "Full Event Description",
                "textarea", false],

            ["gallery", "Gallery Photo URLs or Filenames (one per line)",
                "textarea", false],

            ["highlights", "Event Highlights (one per line)",
                "textarea", false],

            ["results", "Event Report & Results",
                "textarea", false],

            ["registrationLink", "Registration URL",
                "url", false]
        ]
    },

    board: {
        title: "Current Executive Board",
        singular: "Executive Member",
        fields: [
            ["name", "Full Name", "text", true],
            ["role", "Designation", "text", true],
            ["photo", "Photo URL", "url", false],
            ["description", "Short Biography", "textarea", false]
        ]
    },

    pastBoards: {
        title: "Past Executive Boards",
        singular: "Past Member",
        fields: [
            ["name", "Full Name", "text", true],
            ["role", "Previous Designation", "text", true],
            ["year", "Board Term (e.g. 2025/2026)", "text", true],
            ["photo", "Photo URL", "url", false],
            ["description", "Short Biography", "textarea", false]
        ]
    },

    lecturers: {
        title: "Lecturers & Advisors",
        singular: "Lecturer",
        fields: [
            ["name", "Lecturer Name", "text", true],
            ["role", "Designation", "text", true],
            ["photo", "Photo URL", "url", false],
            ["description", "Role in Society / Biography",
                "textarea", false]
        ]
    }
};

function el(tag, className, text) {
    const node = document.createElement(tag);

    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;

    return node;
}

function button(text, className, action) {
    const node = el("button", className, text);
    node.type = "button";
    node.addEventListener("click", action);
    return node;
}

function toast(message) {
    const node = document.getElementById("cmsToast");
    node.textContent = message;
    node.classList.add("visible");

    clearTimeout(toast.timer);

    toast.timer = setTimeout(() => {
        node.classList.remove("visible");
    }, 3000);
}

function save() {
    try {
        CMS.save(data);
        toast("Website content saved successfully.");
        return true;
    } catch (error) {
        toast("Unable to save. Browser storage may be unavailable.");
        return false;
    }
}

function makeField(field, value = "") {
    const [key, label, type, required, options] = field;

    const wrapper = el("label", "cms-field", label);
    let input;

    if (type === "textarea") {
        input = document.createElement("textarea");
        input.rows = 4;
    } else if (type === "select") {
        input = document.createElement("select");

        options.forEach(option => {
            input.add(new Option(option, option));
        });
    } else {
        input = document.createElement("input");
        input.type = type;
    }

    input.name = key;
    input.required = required;

    if (value !== "") input.value = value;

    wrapper.append(input);
    return wrapper;
}

function navigate(page) {
    currentPage = page;
    data = CMS.load();

    document.querySelectorAll("[data-page]").forEach(item => {
        item.classList.toggle(
            "active",
            item.dataset.page === page
        );
    });

    render();
}

function renderOverview() {
    content.append(el("h2", "", "Website Overview"));

    const grid = el("div", "cms-stat-grid");

    [
        ["Events", "events"],
        ["Current Board", "board"],
        ["Past Members", "pastBoards"],
        ["Lecturers", "lecturers"]
    ].forEach(([label, key]) => {
        const card = el("div", "card");

        card.append(
            el("p", "", label),
            el("div", "cms-stat-number", String(data[key].length)),
            button("Manage →", "event-link", () => navigate(key))
        );

        grid.append(card);
    });

    content.append(grid);

    const panel = el("div", "card cms-panel");

    panel.append(
        el("h3", "", "Public Website Management"),
        el("p", "",
            "Manage all society content from this control unit."),
        button("Edit Society Details", "button primary",
            () => navigate("society"))
    );

    content.append(panel);
}

function renderSociety() {
    content.append(el("h2", "", "Society Details"));

    const form = el("form", "card cms-panel");

    const fields = [
        ["introduction", "Society Introduction", "textarea", true],
        ["vision", "Our Vision", "textarea", true],
        ["mission", "Our Mission", "textarea", true]
    ];

    fields.forEach(field => {
        form.append(makeField(field, data.society[field[0]]));
    });

    const submit = el("button", "button primary", "Save Changes");
    submit.type = "submit";
    form.append(submit);

    form.addEventListener("submit", event => {
        event.preventDefault();

        const previous = data.society;
        data.society = Object.fromEntries(new FormData(form));

        if (!save()) data.society = previous;
    });

    content.append(form);
}

function openEditor(id = null) {
    editingId = id;

    const config = modules[currentPage];

    const record = data[currentPage].find(item =>
        item.id === id
    ) || {};

    document.getElementById("editorTitle").textContent =
        (id ? "Edit " : "Add ") + config.singular;

    const fields = document.getElementById("editorFields");
    fields.replaceChildren();

    config.fields.forEach(field => {
        let value = record[field[0]] || "";

        if (field[0] === "status" && (!value || value === "ongoing")) {
            value = record.title === "Nadanu 3.0"
                ? "completed"
                : "upcoming";
        }

        if (Array.isArray(value)) {
            value = value.join("\n");
        }

        fields.append(makeField(field, value));
    });

    if (currentPage === "events") {
        setupEventEditor(record);
    }

    editor.showModal();
}

function removeRecord(id) {
    if (!confirm("Remove this record from the public website?")) {
        return;
    }

    const previous = data[currentPage];

    data[currentPage] = previous.filter(item => item.id !== id);

    if (save()) {
        render();
    } else {
        data[currentPage] = previous;
    }
}

function renderRecords() {
    const config = modules[currentPage];

    const heading = el("div", "cms-heading");

    heading.append(
        el("h2", "", config.title),
        button("+ Add " + config.singular, "button primary",
            () => openEditor())
    );

    content.append(heading);

    const table = el("div", "cms-records");

    if (!data[currentPage].length) {
        table.append(el("p", "empty-state", "No records yet."));
    }

    data[currentPage].forEach(record => {
        const row = el("article", "cms-record");
        const info = el("div", "cms-record-info");

        info.append(
            el("strong", "",
                record.name || record.title || record.role),
            el("p", "",
                [record.role || record.category, record.year]
                    .filter(Boolean).join(" | "))
        );

        const actions = el("div", "cms-record-actions");

        actions.append(
            button("Edit", "button secondary",
                () => openEditor(record.id)),
            button("Delete", "button danger",
                () => removeRecord(record.id))
        );

        row.append(info, actions);
        table.append(row);
    });

    content.append(table);
}

function render() {
    content.replaceChildren();

    if (currentPage === "overview") {
        renderOverview();
    } else if (currentPage === "society") {
        renderSociety();
    } else {
        renderRecords();
    }
}

document.querySelectorAll("[data-page]").forEach(item => {
    item.addEventListener("click", () => navigate(item.dataset.page));
});

document.getElementById("editorForm")
    .addEventListener("submit", event => {
        event.preventDefault();

        const values = Object.fromEntries(
            new FormData(event.target)
        );

        const record = {
            ...(editingId
                ? data[currentPage].find(item => item.id === editingId)
                : {}),
            id: editingId || CMS.createId(),
            ...values
        };

        const previous = data[currentPage];

        if (editingId) {
            data[currentPage] = previous.map(item =>
                item.id === editingId ? record : item
            );
        } else {
            data[currentPage] = [...previous, record];
        }

        if (save()) {
            editor.close();
            render();
        } else {
            data[currentPage] = previous;
        }
    });

document.getElementById("closeEditor")
    .addEventListener("click", () => editor.close());

document.getElementById("cancelEditor")
    .addEventListener("click", () => editor.close());

window.addEventListener("storage", event => {
    if (event.key === CMS_STORAGE_KEY && !editor.open) {
        data = CMS.load();
        render();
    }
});

render();



/* EVENT EDITOR V2 START */

function setupEventEditor(record) {

    const form = document.getElementById("editorForm");
    const fields = document.getElementById("editorFields");

    const status = form.querySelector('[name="status"]');

    if (!status) return;

    const completedFields = [
        "gallery",
        "highlights",
        "results"
    ];

    let uploaded = [];

    try {
        uploaded = JSON.parse(record.uploadedPhotos || "[]");

        if (!Array.isArray(uploaded)) {
            uploaded = [];
        }
    } catch {
        uploaded = [];
    }

    const uploadPanel = el("div", "event-upload-panel");

    uploadPanel.append(
        el("h3", "", "Upload Event Photographs"),
        el("p", "",
            "Select multiple photographs from your computer.")
    );

    const input = document.createElement("input");

    input.type = "file";
    input.accept = "image/jpeg,image/png,image/webp";
    input.multiple = true;
    input.className = "event-file-input";

    const hidden = document.createElement("input");

    hidden.type = "hidden";
    hidden.name = "uploadedPhotos";

    const previews = el("div", "upload-preview-grid");
    const message = el("p", "upload-message", "");

    uploadPanel.append(input, hidden, message, previews);

    fields.append(uploadPanel);

    function renderPreviews() {

        hidden.value = JSON.stringify(uploaded);
        previews.replaceChildren();

        uploaded.forEach((source, index) => {

            const item = el("div", "upload-preview");

            const image = document.createElement("img");

            image.src = source;
            image.alt = "Uploaded event photo";

            const remove = button(
                "Remove",
                "button danger",
                () => {
                    uploaded.splice(index, 1);
                    renderPreviews();
                }
            );

            item.append(image, remove);
            previews.append(item);
        });

        message.textContent =
            uploaded.length + " photograph(s) selected.";
    }

    async function compressPhoto(file) {

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            throw new Error("Unsupported image type.");
        }

        if (file.size > 20 * 1024 * 1024) {
            throw new Error("Image exceeds 20 MB.");
        }

        const objectURL = URL.createObjectURL(file);

        try {
            const image = new Image();

            image.src = objectURL;

            await image.decode();

            const scale = Math.min(
                1,
                1200 / Math.max(image.width, image.height)
            );

            const canvas = document.createElement("canvas");

            canvas.width = Math.max(
                1, Math.round(image.width * scale)
            );

            canvas.height = Math.max(
                1, Math.round(image.height * scale)
            );

            const context = canvas.getContext("2d");

            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, canvas.width, canvas.height);

            context.drawImage(
                image,
                0,
                0,
                canvas.width,
                canvas.height
            );

            return canvas.toDataURL("image/jpeg", 0.65);

        } finally {
            URL.revokeObjectURL(objectURL);
        }
    }

    input.addEventListener("change", async () => {

        const files = [...input.files];

        const submit = form.querySelector('[type="submit"]');

        submit.disabled = true;
        input.disabled = true;
        status.disabled = true;

        message.textContent = "Processing photographs...";

        let warning = "";

        try {
            for (const file of files) {

                const photo = await compressPhoto(file);

                const totalSize = [...uploaded, photo]
                    .reduce((sum, value) => sum + value.length, 0);

                if (totalSize > 1500000) {
                    warning =
                        "Local prototype storage limit reached. Some photos were not added.";
                    break;
                }

                uploaded.push(photo);
            }
        } catch (error) {
            warning = error.message || "Unable to process image.";
        } finally {

            input.value = "";
            input.disabled = false;
            status.disabled = false;
            submit.disabled = false;

            renderPreviews();

            if (warning) {
                message.textContent += " " + warning;
            }
        }
    });

    function updateFields() {

        const completed = status.value === "completed";

        completedFields.forEach(name => {

            const field = form.querySelector(
                '[name="' + name + '"]'
            );

            if (field) {
                field.closest("label").hidden = !completed;
                field.disabled = !completed;
            }
        });

        const registration = form.querySelector(
            '[name="registrationLink"]'
        );

        if (registration) {
            registration.closest("label").hidden = completed;
            registration.disabled = completed;
        }

        uploadPanel.hidden = !completed;
        hidden.disabled = !completed;
        input.disabled = !completed;
    }

    status.addEventListener("change", updateFields);

    renderPreviews();
    updateFields();
}

/* EVENT EDITOR V2 END */


