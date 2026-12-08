const pages = [
    ["bio", "About Me", "👤"],
    ["education", "Education", "🎓"],
    ["experience", "Experience", "🛠"],
    ["projects", "Projects", "📁"],
    ["skills", "Skills", "🔧"],
    ["opensource", "Open Source", "🔗"],
    ["extracurricular", "Extracurricular", "🌟"],
];
const current = document.querySelector("main section")?.id;
const legacy = pages.find(([id]) => location.hash === "#" + id);
if (!current && legacy) {
    location.replace("/" + legacy[0] + "/" + location.search);
} else {
    const links = pages.map(([id, title, icon]) => {
        const state = id === current ? ' aria-current="page" class="active"' : '';
        return `<li title="${title}"><a href="/${id}/" aria-label="${title}"${state}>${icon} <span><strong>${title}</strong></span></a></li>`;
    }).join("");
    const back = current ? '<a class="arrow-left visible" href="/" aria-label="Back to home">← Home</a>' : '';
    document.querySelector("main").insertAdjacentHTML("beforebegin", `
<header>
            <img src="/profile.png" alt="Pranav Agarwal" id="profile-pic">
            <h1>Pranav Agarwal</h1>
            <h3>Driving Data to Decisions.</h3>
            <p class="profile-role">Data Scientist · CVS Health</p>
            <p>📍 Salt Lake City, Utah</p>
            <p>✉️ <a href="mailto:pranava2@uci.edu">pranava2@uci.edu</a> </p>
            <p>✉️ <a href="mailto:pranav.agarw@gmail.com">pranav.agarw@gmail.com</a> </p>
            <p><a href="https://github.com/pranav1601" target="_blank"><i class="fab fa-github"></i> github.com/pranav1601</a></p>
            <p><a href="https://linkedin.com/in/hi-pranav" target="_blank"><i class="fab fa-linkedin-in"></i> linkedin.com/hi-pranav</a></p>
            <p><a href="https://medium.com/@pranav.agarw" target="_blank"><i class="fab fa-medium"></i> @pranav.agarw</a></p>
            <p><a href="/resume_pranav_agarwal.pdf" target="_blank"><i class="fas fa-briefcase"></i> My Resume</a></p>

        </header>
        <nav>${back}<ul>${links}</ul></nav>
    `);
    if (!current) {
        const wrapper = document.querySelector(".wrapper");
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let leaving = false;
        document.querySelector("nav").addEventListener("click", async event => {
            const link = event.target.closest("a[href]");
            if (!link || event.button !== 0 || event.ctrlKey || event.metaKey ||
                event.shiftKey || event.altKey || reducedMotion.matches || !wrapper.animate) return;
            event.preventDefault();
            if (leaving) return;
            leaving = true;
            const exit = wrapper.animate([
                { opacity: 1, transform: "translateX(0)" },
                { opacity: 0, transform: "translateX(-12px)" }
            ], { duration: 260, easing: "ease-in-out", fill: "forwards" });
            try {
                await exit.finished;
            } finally {
                window.location.assign(link.href);
            }
        });
        window.addEventListener("pageshow", event => {
            if (event.persisted) {
                leaving = false;
                wrapper.getAnimations().forEach(animation => animation.cancel());
            }
        });
    }
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments); }
    gtag("js", new Date());
    gtag("config", "G-ZTGF90B2MB");
    document.addEventListener("click", event => {
        const link = event.target.closest("a[href]");
        if (!link) return;
        if (link.pathname === "/resume_pranav_agarwal.pdf") {
            gtag("event", "resume_open", {link_url: link.href});
        }
        const project = link.closest("[data-project]");
        if (project) {
            gtag("event", "project_link_click", {project_name: project.dataset.project, link_url: link.href});
        }
    });
}
