const CMS_STORAGE_KEY = "cs-connect-website-v1";

const CMS = {
    defaults() {
        return {
            society: {
                introduction: "A community of students passionate about computing, technology and creative innovation.",
                vision: "Build a community of innovative, skilled and future-ready technology leaders.",
                mission: "Create opportunities for students to learn, collaborate and develop their potential."
            },

            events: societyData.events.map((event, i) => ({
                id: "event-" + i,
                ...event
            })),

            board: societyData.board.map((role, i) => ({
                id: "member-" + i,
                name: "",
                role: role,
                photo: "",
                description: ""
            })),

            pastBoards: [],
            lecturers: []
        };
    },

    load() {
        try {
            const saved = localStorage.getItem(CMS_STORAGE_KEY);
            if (saved) return JSON.parse(saved);
        } catch (error) {
            console.warn("Unable to read saved content", error);
        }

        return this.defaults();
    },

    save(data) {
        localStorage.setItem(
            CMS_STORAGE_KEY,
            JSON.stringify(data)
        );
    },

    createId() {
        return Date.now().toString(36) +
            Math.random().toString(36).slice(2, 9);
    }
};

