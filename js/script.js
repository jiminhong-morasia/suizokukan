// カレンダーの基本設定

const calendarBody = document.querySelector(".calendar-table tbody");
const calendarMonth = document.querySelector(".calendar-month");

let currentYear = 2027;
let currentMonth = 0; // 0 = 1月

// カレンダーの日付を生成する
function createCalendar() {
    // 表示する年月を設定
    calendarMonth.textContent = `${currentMonth + 1}月`;

    // 前の月の最終日と、今月の最終日を取得
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const lastDate = new Date(currentYear, currentMonth + 1, 0).getDate();

    // カレンダーの日付を一度空にする
    calendarBody.innerHTML = "";


    // 月曜始まりにするため、曜日の番号を調整
    const startDay = (firstDay + 6) % 7;

    // 6行×7列の42マスを作る
    let row;

    for (let i = 0; i < 42; i++) {

        // 7マスごとに新しい行を作る
        if (i % 7 === 0) {
            row = document.createElement("tr");
            calendarBody.appendChild(row);
        }

        const cell = document.createElement("td");

        // 表示する日付を取得（前月・翌月も含む）
        const cellDate = new Date(
            currentYear,
            currentMonth,
            1 - startDay + i
        );

        // 日付の数字
        const dateNumber = document.createElement("span");
        dateNumber.className = "calendar-date";
        dateNumber.textContent = cellDate.getDate();

        // セルに日付を追加
        cell.appendChild(dateNumber);

        // 営業時間の表示エリア
        const businessHours = document.createElement("div");
        businessHours.className = "calendar-business-hours";

        // 開始時刻
        const startTime = document.createElement("span");
        startTime.className = "calendar-start-time";
        startTime.textContent = "START";

        // 矢印
        const arrow = document.createElement("span");
        arrow.className = "calendar-arrow";
        arrow.textContent = "▼";

        // 終了時刻
        const endTime = document.createElement("span");
        endTime.className = "calendar-end-time";
        endTime.textContent = "END";

        // 営業時間をまとめる
        businessHours.appendChild(startTime);
        businessHours.appendChild(arrow);
        businessHours.appendChild(endTime);

        // セルに営業時間を追加
        cell.appendChild(businessHours);

        row.appendChild(cell);
    }

}

// カレンダーを初期表示する
createCalendar();