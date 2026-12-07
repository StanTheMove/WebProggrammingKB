    document.addEventListener("DOMContentLoaded", () => {
        const sysInfo = {
            userAgent: navigator.userAgent,
            platform: navigator.platform || "Unknown OS",
            language: navigator.language
        };
        localStorage.setItem("systemInfo", JSON.stringify(sysInfo));

        const savedInfo = JSON.parse(localStorage.getItem("systemInfo"));
        const footer = document.querySelector("footer");
        if (footer && savedInfo) {
            const infoEl = document.createElement("p");
            infoEl.style.fontSize = "0.8rem";
            infoEl.textContent = `Система: ${savedInfo.platform} | Браузер: ${savedInfo.userAgent}`;
            footer.appendChild(infoEl);
        }

        const VARIANT = 22; 
        fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`)
            .then(res => res.json())
            .then(comments => {
                const container = document.getElementById("comments-container");
                if (!container) return;
                comments.forEach(c => {
                    const div = document.createElement("div");
                    div.className = "comment-card";
                    div.innerHTML = `<h4>${c.name} (${c.email})</h4><p>${c.body}</p>`;
                    container.appendChild(div);
                });
            })
            .catch(err => console.error("Помилка завантаження відгуків:", err));

        const modal = document.getElementById("feedback-modal");
        const closeBtn = document.getElementById("close-modal");
        if (modal) {
            setTimeout(() => {
                if (!sessionStorage.getItem("modalClosed")) {
                    modal.style.display = "flex";
                }
            }, 60000);

            if (closeBtn) {
                closeBtn.addEventListener("click", () => {
                    modal.style.display = "none";
                    sessionStorage.setItem("modalClosed", "true");
                });
            }
        }

        const themeBtn = document.getElementById("theme-toggle");
        const currentHour = new Date().getHours();
        const isDayTime = currentHour >= 7 && currentHour < 21;

        if (!isDayTime) {
            document.body.classList.add("dark-theme");
        }

        if (themeBtn) {
            themeBtn.addEventListener("click", () => {
                document.body.classList.toggle("dark-theme");
            });
        }
    });