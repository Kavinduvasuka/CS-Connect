const eventFilters = {
    upcoming: "all",
    completed: "all"
};

let website = CMS.load();


function element(tag, className, text) {
    const node = document.createElement(tag);

    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;

    return node;
}

function validPhoto(url) {
    if (!url) return false;

    try {
        const parsed = new URL(url, location.href);
        return ["http:", "https:"].includes(parsed.protocol);
    } catch {
        return false;
    }
}


function eventStatus(event) {
    if (event.status === "completed") {
        return "completed";
    }

    if (!event.status &&
        event.title === "Nadanu 3.0") {
        return "completed";
    }

    // Older ongoing records appear under upcoming
    return "upcoming";
}

function statusLabel(status) {
    return status === "completed"
        ? "Completed"
        : "Upcoming";
}
function safeEventURL(value) {
    if (!value || !value.trim()) return "";

    try {
        const url = new URL(value, location.href);

        if (["http:", "https:"].includes(url.protocol)) {
            return url.href;
        }
    } catch (error) {
        return "";
    }

    return "";
}

function eventDate(value) {
    if (!value) return "";

    const date = new Date(value + "T00:00:00");

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

function safePhotoURL(value) {
    if (typeof value !== "string") return "";

    if (/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(value)) {
        return value;
    }

    return safeEventURL(value);
}

function eventImage(url, alt, className) {
    const safeURL = safePhotoURL(url);

    if (!safeURL) return null;

    const image = document.createElement("img");

    image.src = safeURL;
    image.alt = alt;
    image.className = className;
    image.loading = "lazy";

    return image;
}

function createEventCover(event, large = false) {
    const cover = element(
        "div",
        large ? "event-cover large-cover" : "event-cover"
    );

    const placeholder = element(
        "div",
        "event-cover-placeholder",
        event.artwork || event.title
    );

    cover.append(placeholder);

    const image = eventImage(
        event.coverImage || "",
        event.title,
        "event-cover-image"
    );

    if (image) {
        image.addEventListener("load", () => {
            placeholder.hidden = true;
        });

        image.addEventListener("error", () => {
            image.remove();
            placeholder.hidden = false;
        });

        cover.append(image);
    }

    return cover;
}

function createEventMeta(event) {
    const meta = element("div", "event-meta");

    const start = eventDate(event.startDate);
    const end = eventDate(event.endDate);

    if (start) {
        meta.append(
            element(
                "span",
                "",
                "Date: " + start +
                (end && end !== start ? " - " + end : "")
            )
        );
    }

    if (event.time) {
        meta.append(
            element("span", "", "Time: " + event.time)
        );
    }

    if (event.venue) {
        meta.append(
            element("span", "", "Venue: " + event.venue)
        );
    }

    return meta;
}

function showEventDetails(event) {
    const dialog = document.getElementById("eventDialog");
    const details = document.getElementById("eventDetails");

    dialog.classList.add("expanded-event-dialog");
    details.replaceChildren();

    const status = eventStatus(event);

    const tags = element("div", "event-detail-tags");

    tags.append(
        element(
            "span",
            "event-status " + status,
            statusLabel(status)
        ),
        element("span", "event-category-tag", event.category)
    );

    details.append(
        createEventCover(event, true),
        tags,
        element("h2", "event-detail-title", event.title),
        createEventMeta(event)
    );

    const about = element("section", "event-detail-section");

    about.append(
        element("h3", "", "About the Event"),
        element(
            "p",
            "event-full-description",
            event.fullDescription ||
            event.description ||
            "More information will be published soon."
        )
    );

    details.append(about);

    /* POST EVENT CONTENT START */
    if (status === "completed") {
    if (event.highlights) {
        const highlights = element(
            "section",
            "event-detail-section"
        );

        highlights.append(
            element("h3", "", "Event Highlights")
        );

        const list = document.createElement("ul");

        event.highlights
            .split("\n")
            .map(item => item.trim())
            .filter(Boolean)
            .forEach(item => {
                list.append(element("li", "", item));
            });

        highlights.append(list);
        details.append(highlights);
    }

    // Event photo gallery
    const gallery = element(
        "section",
        "event-detail-section"
    );

    gallery.append(
        element("h3", "", "Event Photo Gallery")
    );

    const linkedPhotos = Array.isArray(event.gallery)
        ? event.gallery
        : String(event.gallery || "")
            .split("\n")
            .map(item => item.trim())
            .filter(Boolean);

    let uploadedPhotos = [];

    try {
        uploadedPhotos = JSON.parse(event.uploadedPhotos || "[]");

        if (!Array.isArray(uploadedPhotos)) {
            uploadedPhotos = [];
        }
    } catch {
        uploadedPhotos = [];
    }

    const photos = [...linkedPhotos, ...uploadedPhotos];

    const photoGrid = element(
        "div",
        "event-photo-grid"
    );

    photos.forEach((url, index) => {
        const safeURL = safePhotoURL(url);

        if (!safeURL) return;

        const image = eventImage(
            safeURL,
            event.title + " - Photo " + (index + 1),
            "event-gallery-image"
        );

        const link = document.createElement("a");

        link.href = safeURL;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "event-photo-link";

        link.append(image);

        link.addEventListener("click", event => {
            event.preventDefault();
            previewEventPhoto(safeURL);
        });

        image.addEventListener("error", () => {
            link.replaceChildren(
                element("span", "", "Photo unavailable")
            );
        });

        photoGrid.append(link);
    });

    if (photoGrid.childElementCount) {
        gallery.append(photoGrid);
    } else {
        gallery.append(
            element(
                "p",
                "empty-state",
                status === "upcoming"
                    ? "Event photos will be added after the event."
                    : "Event photographs will be published soon."
            )
        );
    }

    details.append(gallery);

    if (event.results) {
        const results = element(
            "section",
            "event-detail-section"
        );

        results.append(
            element("h3", "", "Event Report & Results"),
            element("p", "event-full-description", event.results)
        );

        details.append(results);
    }

    }

    /* POST EVENT CONTENT END */

    const registrationURL = safeEventURL(
        event.registrationLink
    );

    if (registrationURL && status !== "completed") {
        const registration = document.createElement("a");

        registration.href = registrationURL;
        registration.target = "_blank";
        registration.rel = "noopener noreferrer";
        registration.className = "button primary";
        registration.textContent = "Register Now";

        details.append(registration);
    }

    dialog.showModal();
}


function showEvents() {
    renderEventSection(
        "upcomingEventGrid",
        "upcoming"
    );

    renderEventSection(
        "pastEventGrid",
        "completed"
    );
}

function renderEventSection(gridId, status) {

    const grid = document.getElementById(gridId);

    grid.replaceChildren();

    const category = eventFilters[status];

    const events = website.events.filter(event =>
        eventStatus(event) === status &&
        (
            category === "all" ||
            event.category === category
        )
    );

    events.sort((a, b) => {
        const dateA = a.startDate || "";
        const dateB = b.startDate || "";

        if (!dateA && !dateB) return 0;
        if (!dateA) return 1;
        if (!dateB) return -1;

        return status === "upcoming"
            ? dateA.localeCompare(dateB)
            : dateB.localeCompare(dateA);
    });

    if (!events.length) {
        grid.append(
            element(
                "p",
                "empty-state",
                status === "upcoming"
                    ? "No upcoming events at the moment. Stay tuned!"
                    : "No past events in this category."
            )
        );

        return;
    }

    events.forEach(event => {

        const card = element(
            "article",
            "card event-card"
        );

        const tags = element(
            "div",
            "event-card-tags"
        );

        tags.append(
            element(
                "span",
                "event-status " + status,
                statusLabel(status)
            ),
            element(
                "span",
                "event-category-tag",
                event.category
            )
        );

        card.append(
            createEventCover(event),
            tags,
            element("h3", "", event.title),
            createEventMeta(event),
            element(
                "p",
                "event-summary",
                event.description || ""
            )
        );

        const actions = element(
            "div",
            "event-actions"
        );

        const details = element(
            "button",
            "event-link",
            status === "completed"
                ? "View Details & Gallery"
                : "View Details"
        );

        details.addEventListener("click", () => {
            showEventDetails(event);
        });

        actions.append(details);

        const registrationURL = safeEventURL(
            event.registrationLink
        );

        if (
            registrationURL &&
            status === "upcoming"
        ) {
            const link = document.createElement("a");

            link.href = registrationURL;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.className = "event-register";
            link.textContent = "Register";

            actions.append(link);
        }

        card.append(actions);
        grid.append(card);
    });
}

function memberCard(member) {
    const card = element("article", "card member");

    const initials = (member.name || member.role || "CS")
        .split(" ")
        .filter(Boolean)
        .map(word => word[0])
        .slice(0, 3)
        .join("")
        .toUpperCase();

    const avatar = element("div", "avatar", initials);

    if (validPhoto(member.photo)) {
        const image = document.createElement("img");
        image.src = member.photo;
        image.alt = member.name || member.role;
        image.className = "member-photo";

        image.addEventListener("error", () => {
            image.remove();
        });

        avatar.replaceChildren(image);

        image.addEventListener("error", () => {
            avatar.textContent = initials;
        });
    }

    card.append(
        avatar,
        element("h3", "", member.name || member.role),
        element("p", "member-role",
            member.name ? member.role : "Profile coming soon")
    );

    if (member.year) {
        card.append(element("p", "", member.year));
    }

    if (member.description) {
        card.append(element("p", "", member.description));
    }

    return card;
}

function showMembers(id, members, emptyMessage) {
    const grid = document.getElementById(id);
    grid.replaceChildren();

    if (!members.length) {
        grid.append(element("p", "empty-state", emptyMessage));
        return;
    }

    members.forEach(member => {
        grid.append(memberCard(member));
    });
}

function showPastBoard() {
    const grid = document.getElementById("pastBoardGrid");

    const openYears = new Set(
        [...grid.querySelectorAll("details[open]")]
            .map(item => item.dataset.year)
    );

    grid.replaceChildren();
    grid.className = "past-board-list";

    const groups = new Map();

    website.pastBoards.forEach(member => {
        const year = (member.year || "Unspecified").trim();

        if (!groups.has(year)) {
            groups.set(year, []);
        }

        groups.get(year).push(member);
    });

    const years = [...groups.keys()].sort((a, b) =>
        b.localeCompare(a, undefined, { numeric: true })
    );

    if (!years.length) {
        grid.append(
            element(
                "p",
                "empty-state",
                "Previous executive board records will be published here."
            )
        );
        return;
    }

    const roleOrder = [
        "President",
        "Vice President",
        "Secretary",
        "Assistant Secretary",
        "Treasurer",
        "Assistant Treasurer",
        "Marketing Head",
        "Social Media Manager",
        "Designer",
        "Head of Event Coordination",
        "Academic Event Coordinator",
        "Non-Academic Event Coordinator"
    ];

    function rank(role) {
        const index = roleOrder.findIndex(item =>
            item.toLowerCase() ===
            String(role || "").trim().toLowerCase()
        );

        return index < 0 ? 999 : index;
    }

    years.forEach(year => {
        const members = groups.get(year).sort((a, b) =>
            rank(a.role) - rank(b.role)
        );

        const panel = element("details", "year-panel");
        panel.dataset.year = year;

        if (openYears.has(year)) {
            panel.open = true;
        }

        const summary = element("summary", "year-summary");

        const icon = element("div", "year-icon", "CS");

        const info = element("div", "year-info");

        info.append(
            element("h3", "", "Executive Board " + year),
            element(
                "p",
                "",
                members.length + " Executive Members"
            )
        );

        const arrow = element("span", "year-arrow", "+");

        summary.append(icon, info, arrow);

        const body = element("div", "year-body");
        const memberGrid = element("div", "board-grid");

        members.forEach(member => {
            memberGrid.append(memberCard(member));
        });

        body.append(memberGrid);
        panel.append(summary, body);
        grid.append(panel);
    });
}

function renderWebsite() {
    website = CMS.load();

    const about = document.getElementById("about");

    about.querySelector(".section-description").textContent =
        website.society.introduction;

    const cards = about.querySelectorAll(".card p");

    cards[0].textContent = website.society.vision;
    cards[1].textContent = website.society.mission;

    showEvents();

    showMembers(
        "boardGrid",
        website.board,
        "Executive board details will be published here."
    );

    showMembers(
        "lecturerGrid",
        website.lecturers,
        "Lecturer and advisor profiles will be published here."
    );

    showPastBoard();
}





document.getElementById("closeDialog")
    .addEventListener("click", () => {
        document.getElementById("eventDialog").close();
    });

const menu = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menu.addEventListener("click", () => {
    const open = navigation.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
});

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
    });
});

document.getElementById("year").textContent =
    new Date().getFullYear();

window.addEventListener("storage", event => {
    if (event.key === CMS_STORAGE_KEY) {
        renderWebsite();
    }
});

window.addEventListener("focus", renderWebsite);

renderWebsite();





/* SEPARATE EVENT FILTERS START */

document.querySelectorAll(".event-section-filters")
    .forEach(group => {

        group.querySelectorAll(".filter")
            .forEach(button => {

                button.addEventListener("click", () => {

                    group.querySelectorAll(".filter")
                        .forEach(item => {
                            item.classList.remove("active");
                        });

                    button.classList.add("active");

                    const status = group.dataset.eventSection;

                    eventFilters[status] =
                        button.dataset.category;

                    showEvents();
                });
            });
    });

/* SEPARATE EVENT FILTERS END */


function previewEventPhoto(source) {
    const safe = safePhotoURL(source);

    if (!safe) return;

    const viewer = document.createElement("dialog");
    viewer.className = "photo-viewer";

    const close = element("button", "close-button", "Close");

    close.addEventListener("click", () => {
        viewer.close();
    });

    const image = document.createElement("img");
    image.src = safe;
    image.alt = "Event photograph";

    viewer.append(close, image);
    document.body.append(viewer);

    viewer.addEventListener("close", () => {
        viewer.remove();
    }, { once: true });

    viewer.showModal();
}

