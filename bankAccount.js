// bankAccount.js
// Родительский класс: Банковский счет
export class BankAccount {
    // 3 условно-приватных поля разных типов
    #accountNumber; // string
    #balance;      // number
    #isActive;     // boolean

    /**
     * Конструктор класса
     * @param {string} number - Номер счета
     * @param {number} initialBalance - Начальный баланс
     * @param {boolean} active - Статус активности счета
     */
    constructor(number, initialBalance, active) {
        this.#accountNumber = number;
        this.#balance = initialBalance;
        this.#isActive = active;
        console.log(`BankAccount ${this.#accountNumber} created.`);
    }

    // --- Геттеры и Сеттеры ---

    get accountNumber() {
        return this.#accountNumber;
    }

    set accountNumber(newNumber) {
        if (typeof newNumber === 'string' && newNumber.length > 0) {
            this.#accountNumber = newNumber;
        } else {
            console.error("Недопустимый номер счета.");
        }
    }

    get balance() {
        return this.#balance;
    }

    set balance(newBalance) {
        if (typeof newBalance === 'number' && newBalance >= 0) {
            this.#balance = newBalance;
        } else {
            console.error("Баланс должен быть неотрицательным числом.");
        }
    }

    get isActive() {
        return this.#isActive;
    }

    set isActive(status) {
        if (typeof status === 'boolean') {
            this.#isActive = status;
        } else {
            console.error("Статус активности должен быть булевым.");
        }
    }

    // --- Публичные методы ---

    /**
     * Выводит все условно-приватные поля класса в консоль.
     */
    show() {
        console.log(`--- Информация о счете ${this.#accountNumber} ---`);
        console.log(`Номер счета: ${this.#accountNumber}`);
        console.log(`Баланс: ${this.#balance}`);
        console.log(`Активен: ${this.#isActive ? 'Да' : 'Нет'}`);
    }

    /**
     * Удаляет экземпляр класса (обнуляет поля)
     */
    delete() {
        console.warn(`Удаление счета ${this.#accountNumber}. Поля будут обнулены.`);
        this.#accountNumber = null;
        this.#balance = null;
        this.#isActive = null;
    }

    /**
     * Создает ссылку на экземпляр класса
     * @returns {BankAccount} Ссылка на текущий экземпляр
     */
    copy() {
        console.log(`Создана ссылка на счет ${this.#accountNumber}.`);
        return this; // Возврат ссылки
    }

    // --- Условно-приватный метод ---

    /**
     * Проверяет, достаточно ли средств на счете для операции.
     * @param {number} amount - Сумма для проверки
     * @returns {boolean} - True, если достаточно, иначе false
     */
    #checkFunds(amount) {
        return this.#balance >= amount;
    }

    // Пример использования условно-приватного метода
    withdraw(amount) {
        if (this.#isActive && this.#checkFunds(amount)) {
            this.#balance -= amount;
            console.log(`Списано ${amount}. Новый баланс: ${this.#balance}`);
            return true;
        }
        console.error("Невозможно списать средства: недостаточно средств или счет неактивен.");
        return false;
    }

    // --- Статичный метод ---

    /**
     * Создает новый экземпляр BankAccount с теми же значениями.
     * @param {BankAccount} original - Исходный экземпляр
     * @returns {BankAccount} Новый экземпляр
     */
    static clone(original) {
        // Создаем новый объект с использованием значений исходного
        // Доступ к приватным полям возможен внутри класса BankAccount
        const newInstance = new BankAccount(
            original.#accountNumber,
            original.#balance,
            original.#isActive
        );
        console.log(`Статическое клонирование: создан новый BankAccount с номером ${newInstance.accountNumber}.`);
        return newInstance;
    }
}