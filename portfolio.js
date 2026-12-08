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
    const back = current ? '<a class="arrow-left visible" href="/" aria-label="Back to home">⬅️</a>' : '';
    document.querySelector("main").insertAdjacentHTML("beforebegin", `
<header>
            <img src="/profile.png" alt="Pranav Agarwal" id="profile-pic">
            <h1>Pranav Agarwal</h1>
            <h3> Driving Data to Decisions.</h3>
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
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments); }
    gtag("js", new Date());
    gtag("config", "G-ZTGF90B2MB");
}
