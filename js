
// =================================
// 🌸 MY BEAUTIFUL 2027 CALENDAR
// =================================

const year = 2027;

const monthNames = [
    "January", "February", "March",
    "April", "May", "June",
    "July", "August", "September",
    "October", "November", "December"
];

const dayNames = [
    "Sun", "Mon", "Tue", "Wed",
    "Thu", "Fri", "Sat"
];

// =================================
// 🎀 FESTIVALS AND SPECIAL EVENTS
// =================================

const festivals = {
    "0-1": "🎉 New Year's Day",
    "0-14": "🌾 Makar Sankranti",
    "0-26": "🇮🇳 Republic Day",

    "1-14": "💗 Valentine's Day",

    "2-6": "🕉️ Maha Shivaratri",
    "2-22": "🎨 Holi",

    "3-14": "🌾 Baisakhi",
    "3-15": "🌸 Tamil New Year",

    "4-1": "🌼 Labour Day",
    "4-9": "💐 Mother's Day",

    "5-21": "🧘 International Yoga Day",

    "6-4": "💛 Friendship Day",

    "7-15": "🇮🇳 Independence Day",
    "7-26": "🧵 Raksha Bandhan",

    "8-4": "🦚 Janmashtami",
    "8-5": "📚 Teachers' Day",
    "8-14": "🐘 Ganesh Chaturthi",

    "9-2": "🕊️ Gandhi Jayanti",
    "9-20": "🏹 Dussehra",

    "10-4": "🪔 Diwali",
    "10-14": "🧸 Children's Day",
    "10-24": "🙏 Guru Nanak Jayanti",

    "11-25": "🎄 Christmas",
    "11-31": "🎆 New Year's Eve"
};

// =================================
// 🌷 CREATE CALENDAR
// =================================

const calendar = document.getElementById("calendar");

function createCalendar() {

    calendar.innerHTML = "";

    monthNames.forEach((month, monthIndex) => {

        const firstDay = new Date(year, monthIndex, 1).getDay();

        const totalDays = new Date(
            year,
            monthIndex + 1,
            0
        ).getDate();

        let datesHTML = "";

        // Empty spaces before first date

        for (let i = 0; i < firstDay; i++) {
            datesHTML += `
                <span class="date empty"></span>
            `;
        }

        // Create all dates

        for (let day = 1; day <= totalDays; day++) {

            const weekday = new Date(
                year,
                monthIndex,
                day
            ).getDay();

            const event = festivals[`${monthIndex}-${day}`];

            let classes = "date";

            // Highlight weekends

            if (weekday === 0 || weekday === 6) {
                classes += " weekend";
            }

            // Highlight festivals

            if (event) {
                classes += " festival";
            }

            datesHTML += `
                <span
                    class="${classes}"
                    onclick="showEvent(${monthIndex}, ${day})"
                    title="${event || 'Click to add a note'}"
                >
                    ${day}
                </span>
            `;
        }

        // Monthly events list

        let eventsHTML = "";

        Object.entries(festivals).forEach(([key, event]) => {

            const [m, d] = key.split("-").map(Number);

            if (m === monthIndex) {

                eventsHTML += `
                    <div> ${d} — ${event}</div>
                `;
            }
        });

        // Month card

        const monthCard = document.createElement("div");

        monthCard.className = "month";

        monthCard.innerHTML = `
            <h2>${month} ♡</h2>

            <div class="days">
                ${dayNames.map(day => `<span>${day}</span>`).join("")}
            </div>

            <div class="dates">
                ${datesHTML}
            </div>

            <div class="events">
                <strong>✨ Special Days</strong>

                ${eventsHTML || "🌷 Make your own memories!"}
            </div>
        `;

        calendar.appendChild(monthCard);

    });

}

// =================================
// 💗 CLICK ON A DATE
// =================================

function showEvent(month, day) {

    const event = festivals[`${month}-${day}`];

    const selectedDate = `${day} ${monthNames[month]} ${year}`;

    if (event) {

        alert(
            "🌸 " + selectedDate +
            "\n\n" + event +
            "\n\nHave a beautiful day! 💗"
        );

    } else {

        const note = prompt(
            "🌷 Add your personal note for " + selectedDate
        );

        if (note && note.trim() !== "") {

            alert(
                "💌 Your note:\n\n" +
                selectedDate +
                "\n" + note
            );

        }

    }

}

// =================================
// ✨ SHOW CURRENT DATE
// =================================

function showCurrentDate() {

    const today = new Date();

    const dateElement = document.getElementById("today-date");

    if (dateElement) {

        dateElement.textContent =
            today.toDateString();

    }

}

// =================================
// 🌸 START CALENDAR
// =================================

createCalendar();

showCurrentDate();

console.log("🌷 Welcome to your beautiful 2027 calendar!");
