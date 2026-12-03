
export function BlankBasics() {
    return {
        name: "",
        phone: "",
        email: "",
        website: "",
        socials: "",
        image: null,
        include_address: false,
        address: {
            line1: "",
            line2: "",
            city: "",
            state: "",
            postalcode: ""
        }
    }
}

export function BlankExperience() {
    return {
        jobtitle: "",
        organization: "",
        location: "",
        iscurrent: false,
        startdate: "",
        enddate: "",
        descbullets: true,
        description: ""
    }
}

export function BlankEducation() {
    return {
        degree: "",
        field: "",
        organization: "",
        location: "",
        hasgraduated: false,
        graduationdate: "",
        descbullets: true,
        description: ""
    }
}

export function BlankSkillset() {
    return {
        category: "",
        // not sure yet which of these I'm going to use
        items: [],
        text: ""
    }
}

export function BlankProject() {
    return {
        title: "",
        organization: "",
        date: "",
        description: ""
    }
}

export function BlankReference() {
    return {
        name: "",
        title: "",
        organization: "",
        email: "",
        phone: "",
        relationship: ""
    }
}

export function BlankResume() {
    return {
        basics: BlankBasics(),
        summary: {
            title: "",
            text: ""
        },
        experience: {
            title: "",
            items: []
        },
        education: {
            title: "",
            items: []
        },
        skills: {
            title: "",
            categorize: false,
            items: []
        },
        extras: {
            volunteer: {
                title: "",
                items: []
            },
            leadership: {
                title: "",
                items: []
            },
            projects: {
                title: "",
                items: []
            },
            awards: {
                title: "",
                items: []
            },
            certificates: {
                title: "",
                items: []
            },
            interests: {
                title: "",
                categorize: false,
                items: []
            },
            references: {
                title: "",
                items: []
            },
        },
        type: "",
        template: "",
        order: []
    }
}

export function ResetSection(resume, section) {
    switch (section) {
        case "basics":
            resume.basics = BlankBasics()
            break;
        case "summary":
            resume.summary.title = ""
            resume.summary.text = ""
            break;
        case "experience":
            resume.experience.title = ""
            resume.experience.items = []
            break;
        case "education":
            resume.education.title = ""
            resume.education.items = []
            break;
        case "skills":
            resume.skills.title = ""
            resume.skills.categorize = false
            resume.skills.items = []
            break;
        case "volunteer":
            resume.extras.volunteer.title = ""
            resume.extras.volunteer.items = []
            break;
        case "leadership":
            resume.extras.leadership.title = ""
            resume.extras.leadership.items = []
            break;
        case "projects":
            resume.extras.projects.title = ""
            resume.extras.projects.items = []
            break;
        case "awards":
            resume.extras.awards.title = ""
            resume.extras.awards.items = []
            break;
        case "certificates":
            resume.extras.certificates.title = ""
            resume.extras.certificates.items = []
            break;
        case "interests":
            resume.extras.interests.title = ""
            resume.extras.interests.categorize = false
            resume.extras.interests.items = []
            break;
        case "references":
            resume.extras.references.title = ""
            resume.extras.references.items = []
            break;
    }
}