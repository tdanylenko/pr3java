        let out = document.getElementById("output");
        function log(text) {
            out.textContent += text + "\n";
        }

        // ===== Завдання 1 =====
        log("=== Завдання 1 ===");
        let a = Number(prompt("Введіть перше число:"));
        let b = Number(prompt("Введіть друге число:"));
        log("Число A = " + a);
        log("Число B = " + b);

        log("Додавання: " + (a + b));
        log("Віднімання: " + (a - b));
        log("Множення: " + (a * b));
        log("Ділення: " + (a / b));
        log("Залишок: " + (a % b));

        // ===== Завдання 2 =====
        log("\n=== Завдання === 2");
        let age = Number(prompt("Введіть ваш вік:"));
        log(age >= 18 ? "Ви повнолітній" : "Ви неповнолітній");

        // ===== Завдання 3 =====
        log("\n=== Завдання 3 ===");
        let abonement = prompt("Є абонемент? (true/false):") === "true";
        let money = Number(prompt("Скільки грошей на рахунку?"));

        log((abonement || money > 100) ? "Доступ дозволено" : "Доступ заборонено");

        // ===== Завдання 4 =====
        log("\n=== Завдання 4 ===");
        let num = Number(prompt("Введіть число:"));
        log(num % 2 === 0 ? "Парне" : "Непарне");

        // ===== Завдання 5 =====
        log("\n=== Завдання 5 ===");
        let balance = Number(prompt("Введіть баланс:"));

        balance += 500;
        balance -= 200;
        balance += balance * 0.05;

        log("Підсумковий баланс: " + balance.toFixed(2) + " грн");

        // ===== Завдання 6 =====
        log("\n=== Завдання 6 ===");
        let day = Number(prompt("Введіть номер дня (1-7):"));

        switch (day) {
            case 1: log("Понеділок"); break;
            case 2: log("Вівторок"); break;
            case 3: log("Середа"); break;
            case 4: log("Четвер"); break;
            case 5: log("П'ятниця"); break;
            case 6: log("Субота"); break;
            case 7: log("Неділя"); break;
            default: log("Невірний номер дня");
        }

        // ===== Завдання 7 =====
        log("\n=== Завдання 7 ===");
        let x = Number(prompt("Введіть перше число:"));
        let y = Number(prompt("Введіть друге число:"));

        log("x & y = " + (x & y));
        log("x | y = " + (x | y));
        log("x ^ y = " + (x ^ y));
        log("x << 1 = " + (x << 1));
        log("x >> 1 = " + (x >> 1));